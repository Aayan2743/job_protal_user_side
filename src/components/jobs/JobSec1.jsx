// JobSec1.jsx (mobile -> grid-only)
import React, { useEffect, useState, useCallback, useMemo } from "react";
import PropTypes from "prop-types";
import { Link, useNavigate } from "react-router-dom";
import { Tabs, Tab, TabList, TabPanel } from "react-tabs";
import { List, Grid } from "lucide-react";
import SortBuy from "../dropdown/SortBuy";
import { AuthAPI } from "../../api/AuthAPI"; // <- make sure path matches your project

JobSec1.propTypes = {
  data: PropTypes.array.isRequired,
  loading: PropTypes.bool,
};

function JobSec1({ data = [], loading = false }) {
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 6;
  const navigate = useNavigate();

  // track applying status & applied items locally
  const [applyingIds, setApplyingIds] = useState(new Set());
  const [appliedIds, setAppliedIds] = useState(new Set());

  // responsive / tabs
  const [isMobile, setIsMobile] = useState(false);
  const [selectedTabIndex, setSelectedTabIndex] = useState(0); // 0=list, 1=grid

  // --- NEW: filters
  const [filterExperience, setFilterExperience] = useState("any"); // values: any, 0-1,1-3,3-5,5+
  const [filterLocation, setFilterLocation] = useState(""); // free text

  useEffect(() => {
    const check = () => {
      const mobile = typeof window !== "undefined" ? window.innerWidth < 640 : false; // tailwind 'sm' = 640px
      setIsMobile(mobile);
      if (mobile) setSelectedTabIndex(1); // show grid on mobile
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // derive a safe job location string from several possible fields
  const getJobLocation = (job) => {
    if (!job) return "";
    return (
      (job.location) ||
      (job.city) ||
      (job.city_name) ||
      (job.address) ||
      (job.country) ||
      (job.state) ||
      (job.location_name) ||
      ""
    );
  };

  // derive numeric experience from common fields (if available)
  const getJobExperienceNumber = (job) => {
    if (!job) return null;
    const cand = job.min_experience ?? job.experience ?? job.minExperience ?? job.level ?? job.min_experience_text;
    if (cand === undefined || cand === null) return null;
    // If it's numeric already
    if (typeof cand === "number") return cand;
    // try to parse text like "3", "3-5 years", "2 years", "5+"
    const s = String(cand).toLowerCase().replace(/\s+/g, "");
    // find first number
    const m = s.match(/(\d+)(?:-(\d+))?/);
    if (m) {
      return Number(m[1]);
    }
    // if "senior" or "junior" can't determine -> null
    return null;
  };

  const totalPagesFor = (length) => Math.max(1, Math.ceil(length / jobsPerPage));

  // update page reset when data changes
  useEffect(() => {
    setCurrentPage(1);
  }, [data]);

  // initialize appliedIds from any provided flag in data (optional)
  useEffect(() => {
    const init = new Set();
    (data || []).forEach((j) => {
      if (j?.is_applied_status) init.add(String(j.id));
      if (j?.is_applied || j?.applied || j?.applied_status) init.add(String(j.id));
    });
    setAppliedIds(init);
  }, [data]);

  // ---------- small helpers (copied/adapted from Jobsingle_v1) ----------
  const tryApiCall = useCallback(async (fnCandidates = [], ...args) => {
    let lastErr = null;
    for (const fn of fnCandidates) {
      try {
        if (typeof fn === "function") {
          const res = await fn(...args);
          if (res !== undefined) return res;
        }
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr ?? new Error("All attempts failed");
  }, []);

  function getAuthToken() {
    return (
      localStorage.getItem("token") ||
      localStorage.getItem("authToken") ||
      null
    );
  }

  function ensureAuth() {
    const token = getAuthToken();
    if (!token) {
      navigate("/login", {
        replace: true,
        state: { from: window.location.pathname },
      });
      return false;
    }
    return true;
  }

  // ---------- Apply flow for listing Apply button ----------
  const handleApply = async (e, job) => {
    e?.stopPropagation?.();

    if (!job) return;
    const jobId = job.id;
    const idKey = String(jobId);

    if (applyingIds.has(idKey) || appliedIds.has(idKey)) return;

    if (!ensureAuth()) return;

    const frontPaidVal =
      job.is_paid ?? job.paid ?? job.paid_status ?? job.payment_required ?? null;

    const isExplicitlyUnpaid =
      frontPaidVal === false ||
      frontPaidVal === 0 ||
      String(frontPaidVal).toLowerCase() === "false" ||
      String(frontPaidVal) === "0";

    if (isExplicitlyUnpaid) {
      window.alert("This job requires payment before applying. Redirecting to payment.");
      return;
    }

    setApplyingIds((s) => {
      const n = new Set(s);
      n.add(idKey);
      return n;
    });
    const priorApplied = appliedIds.has(idKey);
    if (!priorApplied) setAppliedIds((s) => {
      const n = new Set(s);
      n.add(idKey);
      return n;
    });

    try {
      const paidCheckFns = [
        AuthAPI.checkPaidStatus,
        AuthAPI.getPaidStatus,
        AuthAPI.verifyPaid,
      ].filter(Boolean);

      let paidOk = true;
      try {
        if (paidCheckFns.length > 0) {
          const payRes = await tryApiCall(paidCheckFns, { job_id: jobId });
          const p = payRes?.data ?? payRes ?? {};
          if (typeof p.paid !== "undefined") paidOk = Boolean(p.paid);
          if (typeof p.success !== "undefined" && !p.success) paidOk = false;
        }
      } catch {
        paidOk = true;
      }

      if (!paidOk) {
        setAppliedIds((s) => {
          const n = new Set(s);
          n.delete(idKey);
          return n;
        });
        window.alert("You must complete payment before applying. Redirecting to payment.");
        return;
      }

      const statusFns = [
        AuthAPI.getApplyStatus,
        AuthAPI.getApplicationStatus,
        AuthAPI.checkApplication,
      ].filter(Boolean);

      try {
        if (statusFns.length > 0) {
          const stRes = await tryApiCall(statusFns, { job_id: jobId });
          const st = stRes?.data ?? stRes ?? {};
          if (st?.applied) {
            setAppliedIds((s) => new Set(s).add(idKey));
            setApplyingIds((s) => {
              const n = new Set(s);
              n.delete(idKey);
              return n;
            });
            return;
          }
        }
      } catch {
        // ignore and continue to apply
      }

      const applyFns = [
        AuthAPI.appliedjob,
        AuthAPI.applyToJob,
        AuthAPI.apply_job,
        AuthAPI.apply,
      ].filter(Boolean);

      if (applyFns.length === 0) {
        setAppliedIds((s) => new Set(s).add(idKey));
        setApplyingIds((s) => {
          const n = new Set(s);
          n.delete(idKey);
          return n;
        });
        return;
      }

      const applyRes = await tryApiCall(applyFns, { job_id: jobId });
      const result = applyRes?.data ?? applyRes ?? {};

      if (typeof result.success !== "undefined" && !result.success) {
        setAppliedIds((s) => {
          const n = new Set(s);
          if (!priorApplied) n.delete(idKey);
          return n;
        });
        window.alert(result?.message ?? "Apply failed.");
      } else {
        if (result?.data?.is_applied_status !== undefined) {
          const applied = Boolean(result.data.is_applied_status);
          setAppliedIds((s) => {
            const n = new Set(s);
            if (applied) n.add(idKey);
            else n.delete(idKey);
            return n;
          });
        } else {
          setAppliedIds((s) => new Set(s).add(idKey));
        }
      }
    } catch (err) {
      setAppliedIds((s) => {
        const n = new Set(s);
        if (!priorApplied) n.delete(idKey);
        return n;
      });
      console.error("Error applying to job:", err);
      window.alert("Apply failed. Please try again.");
    } finally {
      setApplyingIds((s) => {
        const n = new Set(s);
        n.delete(idKey);
        return n;
      });
    }
  };

  // helper to get experience display value (we'll prefer min_experience field)
  const getExperienceLabel = (job) => {
    return job?.min_experience ?? job?.min_experience_text ?? job?.experience ?? job?.minExperience ?? job?.level ?? "—";
  };

  // ---------- Filtering logic (NEW) ----------
  const matchesExperienceFilter = (job) => {
    if (!filterExperience || filterExperience === "any") return true;
    const num = getJobExperienceNumber(job);
    // if cannot parse numeric experience from job, be permissive (include it)
    if (num === null) return true;
    switch (filterExperience) {
      case "0-1":
        return num >= 0 && num <= 1;
      case "1-3":
        return num >= 1 && num <= 3;
      case "3-5":
        return num >= 3 && num <= 5;
      case "5+":
        return num >= 5;
      default:
        return true;
    }
  };

  const matchesLocationFilter = (job) => {
    if (!filterLocation || filterLocation.trim() === "") return true;
    const jobLoc = (getJobLocation(job) || "").toString().toLowerCase();
    const query = filterLocation.trim().toLowerCase();
    return jobLoc.includes(query);
  };

  // filteredData is memoized for performance
  const filteredData = useMemo(() => {
    if (!Array.isArray(data)) return [];
    return data.filter((job) => matchesExperienceFilter(job) && matchesLocationFilter(job));
  }, [data, filterExperience, filterLocation]);

  // we must compute total pages and slice based on filteredData
  const totalPages = totalPagesFor(filteredData.length);

  useEffect(() => {
    // clamp currentPage when filteredData length changes
    if (currentPage > totalPages) setCurrentPage(1);
  }, [filteredData.length, totalPages]); // eslint-disable-line

  const startIndex = (currentPage - 1) * jobsPerPage;
  const currentJobs = filteredData.slice(startIndex, startIndex + jobsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const findPageForJob = (jobId) => {
    const idx = (filteredData || []).findIndex((j) => String(j.id) === String(jobId));
    if (idx === -1) return -1;
    return Math.floor(idx / jobsPerPage) + 1;
  };

  const handleView = (jobId) => {
    const page = findPageForJob(jobId);
    if (page === -1) return navigate(`/jobsingle_v1/${jobId}`);

    if (page !== currentPage) {
      setCurrentPage(page);
      setTimeout(() => navigate(`/jobsingle_v1/${jobId}`), 120);
    } else {
      navigate(`/jobsingle_v1/${jobId}`);
    }
  };

  // ---------- If mobile: render grid-only (NO Tabs at all) ----------
  if (isMobile) {
    return (
      <section className="inner-jobs-section">
        <div className="tf-container">
          <div className="row">
            <div className="wd-meta-select-job">
              <div className="wd-findjob-filer">
                <div className="group-select-display">
                  <p className="nofi-job px-2">
                    <span>{filteredData?.length || 0}</span> jobs recommended for you
                  </p>
                </div>

               
              </div>
            </div>

            {/* GRID ONLY */}
            <div className="content-tab mt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
                {currentJobs.map((job) => {
                  const applied = appliedIds.has(String(job.id));
                  const applying = applyingIds.has(String(job.id));
                  return (
                    <article
                      key={job.id}
                      className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden cursor-pointer flex flex-col max-w-[400px] w-full"
                      onClick={() => handleView(job.id)}
                    >
                      <div className="w-full h-44 bg-gray-100 overflow-hidden">
                        <img
                          src={job.company_logo || job.user_image || "/default.png"}
                          alt={job.title}
                          onError={(e) => { e.target.src = "/default.png"; }}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start gap-4">
                            <img
                              src={job.user_image || job.company_logo || "/default-avatar.png"}
                              alt="avatar"
                              className="w-12 h-12 rounded-full object-cover ring-1 ring-gray-100"
                            />
                            <div className="min-w-0">
                              <h3 className="text-lg font-semibold text-gray-900 truncate">
                                <Link to={`/jobsingle_v1/${job.id}`} className="inline-block">
                                  {job.title}
                                </Link>
                              </h3>
                              <div className="text-sm text-gray-500">{job.category_name || job.industry}</div>
                              <div className="text-sm text-gray-500">Experience: {job.min_experience}</div>
                             
                            </div>

                            <div className="ml-auto text-right">
                              <div className="text-xs text-gray-500">working hours</div>
                              <div className="text-sm text-gray-900">{job.timings || "-"}</div>
                            </div>
                          </div>

                          <ul className="mt-4 space-y-2 text-sm text-gray-600">
                            <li className="flex items-center gap-2">
                              <span>💰</span>
                              <span>
                                Salary: <span className="font-medium">{job.salary_min || "-"} - {job.salary_max || "-"} {job.salary_period ? `/${job.salary_period}` : "/year"}</span>
                              </span>
                            </li>
                            <li className="flex items-center gap-2">
                              <span>🧠</span>
                              <span>
                                Experience: <span className="font-medium">{getExperienceLabel(job)}</span>
                              </span>
                            </li>
                            <li className="flex items-center gap-2">
                              <span>🔧</span>
                              <span>
                                Skills Required: <span className="font-medium">{job.skills_tools || job.skills_required || job.skillsRequired || "—"}</span>
                              </span>
                            </li>
                          </ul>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                          <div>
                            <div className="text-xs text-gray-400">Deadline: <span className="text-sm text-gray-600">{job.application_deadline ? job.application_deadline.split("T")[0] : "-"}</span></div>
                            <div className="mt-3">
                              <span className="inline-block bg-purple-100 text-purple-700 text-xs px-3 py-1 rounded-full">{(job.job_type || job.work_type || "full-time").toLowerCase()}</span>
                            </div>
                          </div>

                          <div>
                            {applied ? (
                              <button
                                className="px-3 py-1.5 bg-green-600 text-white rounded-md"
                                onClick={(e) => { e.stopPropagation(); }}
                                disabled
                                aria-pressed="true"
                              >
                                Already Applied
                              </button>
                            ) : (
                              <button
                                className={`px-3 py-1.5 rounded-md ${applying ? "bg-blue-400 text-white cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"}`}
                                onClick={(e) => { e.stopPropagation(); handleApply(e, job); }}
                                disabled={applying}
                                title={applying ? "Applying..." : "Apply Now"}
                              >
                                {applying ? "Applying..." : "Apply Now"}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* pagination (mobile still supports pagination) */}
              {totalPages > 1 && (
                <ul className="pagination-job padding flex justify-center items-center gap-2 mt-8">
                  <li>
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className={`px-4 py-2 text-lg rounded-lg border transition-all duration-200 ${
                        currentPage === 1 ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-white text-gray-700 hover:bg-blue-600 hover:text-white"
                      }`}
                    >
                      <i className="icon-keyboard_arrow_left" />
                    </button>
                  </li>

                  {Array.from({ length: totalPages }, (_, index) => (
                    <li key={index + 1}>
                      <button
                        onClick={() => handlePageChange(index + 1)}
                        className={`w-10 h-10 text-lg font-medium rounded-full border transition-all duration-200 ${
                          currentPage === index + 1 ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700 hover:bg-blue-100"
                        }`}
                      >
                        {index + 1}
                      </button>
                    </li>
                  ))}

                  <li>
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className={`px-4 py-2 text-lg rounded-lg border transition-all duration-200 ${
                        currentPage === totalPages ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-white text-gray-700 hover:bg-blue-600 hover:text-white"
                      }`}
                    >
                      <i className="icon-keyboard_arrow_right" />
                    </button>
                  </li>
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ---------- Non-mobile: original Tabs + list/grid behavior ----------
  return (
    <section className="inner-jobs-section">
      <div className="tf-container">
        <div className="row">
          <Tabs
            className="col-lg-12 tf-tab"
            selectedIndex={selectedTabIndex}
            onSelect={(index) => setSelectedTabIndex(index)}
          >
            {/* header area */}
            <div className="wd-meta-select-job">
              <div className="wd-findjob-filer">
                <div className="group-select-display">
                  {!isMobile && (
                    <TabList className="flex gap-3 bg-white p-2 rounded-lg shadow-sm border border-gray-200">
                      <Tab
                        aria-label="List view"
                        title="List view"
                        className="px-4 py-2 rounded-md text-gray-600 border border-gray-200 hover:bg-gray-100 hover:text-gray-800 transition-all duration-200 flex items-center justify-center"
                        selectedClassName="!bg-cyan-600 !text-white !border-cyan-600 shadow-md"
                      >
                        <List className="w-5 h-5" />
                      </Tab>

                      <Tab
                        aria-label="Grid view"
                        title="Grid view"
                        className="px-4 py-2 rounded-md text-gray-600 border border-gray-200 hover:bg-gray-100 hover:text-gray-800 transition-all duration-200 flex items-center justify-center"
                        selectedClassName="!bg-cyan-600 !text-white !border-cyan-600 shadow-md"
                      >
                        <Grid className="w-5 h-5" />
                      </Tab>
                    </TabList>
                  )}

                  <p className="nofi-job px-2">
                    <span>{filteredData?.length || 0}</span> jobs recommended for you
                  </p>
                </div>

               
              </div>
            </div>

            <div className="content-tab">
              {/* list view */}
              {!isMobile && (
                <TabPanel className="inner">
                  {currentJobs.map((job) => {
                    const applied = appliedIds.has(String(job.id));
                    const applying = applyingIds.has(String(job.id));
                    return (
                      <div
                        key={job.id}
                        className="features-job style-3"
                        onClick={() => handleView(job.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => { if (e.key === "Enter") handleView(job.id) }}
                        style={{ cursor: "pointer" }}
                      >
                        <div className="inner-box">
                          <div className="company">
                            <div className="logo-company">
                              <img src={job.user_image} alt="Company" />
                            </div>
                            <div className="box-content">
                              <h4>
                                <Link to={`/jobsingle_v1/${job.id}`}>{job.category_name}</Link>
                              </h4>
                              <h3>
                                <Link to={`/jobsingle_v1/${job.id}`}>{job.title}</Link>
                              </h3>
                              {/* <div className="text-sm text-gray-500">Location: {getJobLocation(job) || "-"}</div> */}
                            </div>
                          </div>

                          <ul className="info">
                            <li>{job.level || "-"}</li>
                            <div className="text-sm text-gray-500">Experience: {job.min_experience}</div>
                             
                          </ul>

                          <div className="category">
                            <ul className="job-tag">
                              <li><Link to="#">{job.job_type}</Link></li>
                              <li><Link to="#">{job.work_type}</Link></li>
                              <li><Link to="#">{job.skills_tools}</Link></li>
                            </ul>
                          </div>

                          <div className="salary">
                            <span className="icon-dolar1" />
                            <p>
                              {job.salary_min} - {job.salary_max}
                              <span className="year">/{job.salary_period}</span>
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between">
                            <div>
                              {applied ? (
                                <button
                                  className="px-3 py-1.5 bg-green-600 text-white rounded-md"
                                  onClick={(e) => { e.stopPropagation(); }}
                                  disabled
                                  aria-pressed="true"
                                >
                                  Already Applied
                                </button>
                              ) : (
                                <button
                                  className={`px-3 py-1.5 rounded-md ${applying ? "bg-blue-400 text-white cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"}`}
                                  onClick={(e) => { e.stopPropagation(); handleApply(e, job); }}
                                  disabled={applying}
                                  title={applying ? "Applying..." : "Apply Now"}
                                >
                                  {applying ? "Applying..." : "Apply Now"}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>

                        <Link
                          to={`/jobsingle_v1/${job.id}`}
                          className="RigWorldJobs-link-item"
                          tabIndex="0"
                          style={{ pointerEvents: "none" }}
                        />
                      </div>
                    );
                  })}

                  {totalPages > 1 && (
                    <ul className="pagination-job padding flex justify-center items-center gap-2 mt-6">
                      <li>
                        <button
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                          className={`px-4 py-2 text-lg rounded-lg border transition-all duration-200 ${
                            currentPage === 1
                              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                              : "bg-white text-gray-700 hover:bg-blue-600 hover:text-white"
                          }`}
                        >
                          <i className="icon-keyboard_arrow_left"></i>
                        </button>
                      </li>

                      {Array.from({ length: totalPages }, (_, index) => (
                        <li key={index + 1}>
                          <button
                            onClick={() => handlePageChange(index + 1)}
                            className={`w-10 h-10 text-lg font-medium rounded-full border transition-all duration-200 ${
                              currentPage === index + 1
                                ? "bg-blue-600 text-white border-blue-600"
                                : "bg-white text-gray-700 hover:bg-blue-100"
                            }`}
                          >
                            {index + 1}
                          </button>
                        </li>
                      ))}

                      <li>
                        <button
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className={`px-4 py-2 text-lg rounded-lg border transition-all duration-200 ${
                            currentPage === totalPages
                              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                              : "bg-white text-gray-700 hover:bg-blue-600 hover:text-white"
                          }`}
                        >
                          <i className="icon-keyboard_arrow_right"></i>
                        </button>
                      </li>
                    </ul>
                  )}
                </TabPanel>
              )}

              {/* grid view (non-mobile still shows inside Tabs) */}
              <TabPanel className="inner">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
                  {currentJobs.map((job) => {
                    const applied = appliedIds.has(String(job.id));
                    const applying = applyingIds.has(String(job.id));
                    return (
                      <article
                        key={job.id}
                        className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden cursor-pointer flex flex-col max-w-[400px] w-full"
                        onClick={() => handleView(job.id)}
                      >
                        <div className="w-full h-44 bg-gray-100 overflow-hidden">
                          <img
                            src={job.company_logo || job.user_image || "/default.png"}
                            alt={job.title}
                            onError={(e) => { e.target.src = "/default.png"; }}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start gap-4">
                              <img
                                src={job.user_image || job.company_logo || "/default-avatar.png"}
                                alt="avatar"
                                className="w-12 h-12 rounded-full object-cover ring-1 ring-gray-100"
                              />
                              <div className="min-w-0">
                                <h3 className="text-lg font-semibold text-gray-900 truncate">
                                  <Link to={`/jobsingle_v1/${job.id}`} className="inline-block">
                                    {job.title}
                                  </Link>
                                </h3>
                                <div className="text-sm text-gray-500">{job.category_name || job.industry}</div>
                                 <div className="text-sm text-gray-500">Experience: {job.min_experience}</div>
                             
                              </div>

                              {/* <div className="ml-auto text-right">
                                <div className="text-xs text-gray-500">working hours</div>
                                <div className="text-sm text-gray-900">{job.timings || "-"}</div>
                              </div> */}
                            </div>

                            <ul className="mt-4 space-y-2 text-sm text-gray-600">
                              <li className="flex items-center gap-2">
                                <span>💰</span>
                                <span>
                                  Salary: <span className="font-medium">{job.salary_min || "-"} - {job.salary_max || "-"} {job.salary_period ? `/${job.salary_period}` : "/year"}</span>
                                </span>
                              </li>
                              <li className="flex items-center gap-2">
                                <span>🧠</span>
                                  <div className="text-sm text-gray-500">Experience: {job.min_experience}</div>
                             
                              </li>
                              <li className="flex items-center gap-2">
                                <span>🔧</span>
                                <span>
                                  Skills Required: <span className="font-medium">{job.skills_tools || job.skills_required || job.skillsRequired || "—"}</span>
                                </span>
                              </li>
                             <li className="flex items-center gap-2">
  <span>⏰</span>
  <span>
    Working Hours: <span className="font-medium">{job.timings || job.skills_required || job.skillsRequired || "—"}</span>
  </span>
</li>

                            </ul>
                          </div>

                          <div className="mt-4 flex items-center justify-between">
                            <div>
                              <div className="text-xs text-gray-400">Deadline: <span className="text-sm text-gray-600">{job.application_deadline ? job.application_deadline.split("T")[0] : "-"}</span></div>
                              <div className="mt-3">
                                <span className="inline-block bg-purple-100 text-purple-700 text-xs px-3 py-1 rounded-full">{(job.job_type || job.work_type || "full-time").toLowerCase()}</span>
                              </div>
                            </div>

                            <div>
                              {applied ? (
                                <button
                                  className="px-3 py-1.5 bg-green-600 text-white rounded-md"
                                  onClick={(e) => { e.stopPropagation(); }}
                                  disabled
                                  aria-pressed="true"
                                >
                                  Already Applied
                                </button>
                              ) : (
                                <button
                                  className={`px-3 py-1.5 rounded-md ${applying ? "bg-blue-400 text-white cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"}`}
                                  onClick={(e) => { e.stopPropagation(); handleApply(e, job); }}
                                  disabled={applying}
                                  title={applying ? "Applying..." : "Apply Now"}
                                >
                                  {applying ? "Applying..." : "Apply Now"}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {totalPages > 1 && (
                  <ul className="pagination-job padding flex justify-center items-center gap-2 mt-8">
                    <li>
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`px-4 py-2 text-lg rounded-lg border transition-all duration-200 ${
                          currentPage === 1 ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-white text-gray-700 hover:bg-blue-600 hover:text-white"
                        }`}
                      >
                        <i className="icon-keyboard_arrow_left" />
                      </button>
                    </li>

                    {Array.from({ length: totalPages }, (_, index) => (
                      <li key={index + 1}>
                        <button
                          onClick={() => handlePageChange(index + 1)}
                          className={`w-10 h-10 text-lg font-medium rounded-full border transition-all duration-200 ${
                            currentPage === index + 1 ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700 hover:bg-blue-100"
                          }`}
                        >
                          {index + 1}
                        </button>
                      </li>
                    ))}

                    <li>
                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className={`px-4 py-2 text-lg rounded-lg border transition-all duration-200 ${
                          currentPage === totalPages ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-white text-gray-700 hover:bg-blue-600 hover:text-white"
                        }`}
                      >
                        <i className="icon-keyboard_arrow_right" />
                      </button>
                    </li>
                  </ul>
                )}
              </TabPanel>
            </div>
          </Tabs>
        </div>
      </div>
    </section>
  );
}

export default JobSec1;
