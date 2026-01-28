import React, { useRef, useState, useEffect, useMemo } from "react";
import Footer from "../components/footer";
import Gotop from "../components/gotop";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { Collapse } from "react-collapse";
//import logo from "../assets/images/logo.png";
import Header4 from "../components/header/Header4";
import { AuthAPI } from "../api/AuthAPI";
import Gallery from "../components/popup/Gallery";
import VideoModal from "../components/popup/Video";
//import lo1 from "../assets/images/logo-company/cty4.png";

function Jobsingle_v1() {
  const { id } = useParams();
  const navigate = useNavigate();
  const progressRef = useRef();
  const [targetHeight, setTargetHeight] = useState(0);
  const [toggle, setToggle] = useState({ key: "", status: false });
  const [isShowMobile, setShowMobile] = useState(false);

  // Job states
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  // Wishlist and apply busy flags
  const [wishlistBusy, setWishlistBusy] = useState(false);
  const [isApplying, setIsApplying] = useState(false);

  // Related jobs
  const [relatedJobs, setRelatedJobs] = useState([]);
  const [relatedLoading, setRelatedLoading] = useState(false);

  // Inline video play state
  const [isPlaying, setIsPlaying] = useState(false);

  // Contact form state
  const [contact, setContact] = useState({ subject: "", message: "" });
  const [contactLoading, setContactLoading] = useState(false);

  // Menu handlers
  const handleToggle = (key) => {
    if (toggle.key === key) setToggle({ status: false });
    else setToggle({ status: true, key });
  };
  const handleMobile = () => {
    const getMobile = document.querySelector(".menu-mobile-popup");
    setShowMobile((s) => !s);
    if (!isShowMobile) getMobile?.classList?.add("modal-menu--open");
    else getMobile?.classList?.remove("modal-menu--open");
  };

  useEffect(() => {
    if (progressRef?.current) {
      setTargetHeight(progressRef.current.offsetTop || 0);
    }
  }, [progressRef]);

  // ---------- Helpers (auth + API fallbacks) ----------
  async function tryApiCall(fnCandidates = [], ...args) {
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
  }

  function getAuthToken() {
    return (
      localStorage.getItem("token") || localStorage.getItem("authToken") || null
    );
  }

  function ensureAuth() {
    const token = getAuthToken();
    if (!token) {
      // preserve return path
      navigate("/login", {
        replace: true,
        state: { from: window.location.pathname },
      });
      return false;
    }
    return true;
  }

  // ---------- Fetch job by id ----------
  useEffect(() => {
    if (!id) {
      setJob(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchJob = async () => {
      setLoading(true);
      try {
        // try standard names
        const getFns = [
          AuthAPI.getjobbyid,
          AuthAPI.getJobById,
          AuthAPI.getJob,
        ]?.filter(Boolean);
        let res;
        try {
          res = await tryApiCall(getFns, id);
        } catch (e) {
          if (AuthAPI.getjobbyid && typeof AuthAPI.getjobbyid === "function") {
            res = await AuthAPI.getjobbyid(id);
          } else {
            throw e;
          }
        }

        const payload = res?.data ?? res;
        const jobData =
          payload?.success && payload?.data
            ? payload.data
            : payload?.data ?? payload;

        if (jobData) {
          // normalize booleans
          jobData.is_applied_status = Boolean(jobData.is_applied_status);
          jobData.wishlist_status = Boolean(jobData.wishlist_status);
          setJob(jobData);
        } else {
          setJob(null);
        }
      } catch (err) {
        if (err.name !== "AbortError")
          console.error("Error fetching job details:", err);
        setJob(null);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();

    return () => controller.abort();
  }, [id, navigate]);

  // ---------- Fetch related jobs after job is loaded ----------
  useEffect(() => {
    if (!job) {
      setRelatedJobs([]);
      return;
    }

    const controller = new AbortController();
    const signal = controller.signal;

    const toIdString = (v) => (v === null || v === undefined ? "" : String(v));
    const dateFor = (j) =>
      j.created_at ??
      j.createdAt ??
      j.postedDate ??
      j.post_date ??
      j.date ??
      j.application_deadline ??
      j.updated_at ??
      "";

    const extractCategoryId = (j) =>
      j.category_id ??
      j.categoryId ??
      (j.category && j.category.id) ??
      j.cat_id ??
      null;

    const extractCategoryName = (j) =>
      j.category_name ??
      (j.category && j.category.name) ??
      j.categoryName ??
      null;

    const fetchRelated = async () => {
      setRelatedLoading(true);
      try {
        const catIdRaw =
          job.category_id ??
          job.category?.id ??
          job.categoryId ??
          job.cat_id ??
          null;
        const catNameRaw =
          job.category_name ?? job.category?.name ?? job.categoryName ?? null;
        const catId = toIdString(catIdRaw);
        const catName = (catNameRaw || "").toString().toLowerCase();

        // 1) try server-side category endpoint(s)
        const catFns = [
          AuthAPI.getJobsByCategory,
          AuthAPI.getjobsbycategory,
          AuthAPI.get_jobs_by_category,
          AuthAPI.getJobByCategory,
          AuthAPI.getJobsForCategory,
        ].filter(Boolean);

        if (catFns.length > 0 && catId) {
          try {
            const attempts = [
              () =>
                tryApiCall(catFns, {
                  category_id: catId,
                  limit: 6,
                  sort: "desc",
                }),
              () => tryApiCall(catFns, catId, { limit: 6 }),
              () => tryApiCall(catFns, { categoryId: catId, per_page: 6 }),
              () => tryApiCall(catFns, catId),
            ];

            let serverRes = null;
            for (const attempt of attempts) {
              try {
                serverRes = await attempt();
                if (serverRes) break;
              } catch (err) {
                // try next
              }
            }

            if (serverRes) {
              const payload = serverRes?.data ?? serverRes ?? {};
              let list = payload?.data ?? payload?.rows ?? payload ?? [];
              if (!Array.isArray(list)) list = [];

              const filtered = list.filter(
                (j) =>
                  toIdString(extractCategoryId(j)) === catId &&
                  String(j.id) !== String(job.id)
              );
              filtered.sort((a, b) => {
                const da = new Date(dateFor(a) || 0).getTime();
                const db = new Date(dateFor(b) || 0).getTime();
                if (db !== da) return db - da;
                return (b.id || 0) - (a.id || 0);
              });

              setRelatedJobs(filtered.slice(0, 4));
              setRelatedLoading(false);
              return;
            }
          } catch {
            // fallthrough to client-side fetch
          }
        }

        // 2) fallback: fetch all jobs and filter client-side
        const allFns = [
          AuthAPI.getalljobs,
          AuthAPI.getAllJobs,
          AuthAPI.getJobs,
          AuthAPI.get_jobs,
        ].filter(Boolean);
        if (allFns.length === 0) {
          setRelatedJobs([]);
          setRelatedLoading(false);
          return;
        }

        const allRes = await tryApiCall(allFns);
        if (signal.aborted) return;

        const payload = allRes?.data ?? allRes ?? [];
        const jobsArray = payload?.data ?? payload?.rows ?? payload ?? [];
        if (!Array.isArray(jobsArray)) {
          setRelatedJobs([]);
          setRelatedLoading(false);
          return;
        }

        let filtered = jobsArray.filter(
          (j) =>
            toIdString(extractCategoryId(j)) === catId &&
            String(j.id) !== String(job.id)
        );
        if ((!filtered || filtered.length === 0) && catName) {
          filtered = jobsArray.filter(
            (j) =>
              (extractCategoryName(j) || "").toString().toLowerCase() ===
                catName && String(j.id) !== String(job.id)
          );
        }

        if (!filtered || filtered.length === 0) {
          filtered = jobsArray.filter((j) => String(j.id) !== String(job.id));
        }

        filtered.sort((a, b) => {
          const da = new Date(dateFor(a) || 0).getTime();
          const db = new Date(dateFor(b) || 0).getTime();
          if (db !== da) return db - da;
          const ai = Number(a.id ?? 0);
          const bi = Number(b.id ?? 0);
          return bi - ai;
        });

        setRelatedJobs(filtered.slice(0, 4));
        setRelatedLoading(false);
      } catch (err) {
        console.error("Error fetching related jobs (robust):", err);
        setRelatedJobs([]);
        setRelatedLoading(false);
      }
    };

    fetchRelated();

    return () => controller.abort();
  }, [job]);

  const handleWishlistToggle = async (e) => {
    e.preventDefault();
    if (!job || wishlistBusy) return;

    if (!ensureAuth()) return;

    const jobId = job.id;
    setJob((prev) => ({ ...prev, wishlist_status: !prev.wishlist_status }));
    setWishlistBusy(true);

    try {
      const checkFns = [
        AuthAPI.checkPaidStatus,
        AuthAPI.getPaidStatus,
        AuthAPI.verifyPaid,
      ].filter(Boolean);
      try {
        if (checkFns.length > 0) {
          await tryApiCall(checkFns, { job_id: jobId });
        }
      } catch (chkErr) {
        console.debug("Paid-check missing or failed (continuing):", chkErr);
      }

      const wishlistFns = [
        AuthAPI.updateLike,
        AuthAPI.toggleWishlist,
        AuthAPI.addToWishlist,
        AuthAPI.add_to_wishlist,
      ].filter(Boolean);
      const res = await tryApiCall(wishlistFns, { job_id: jobId });

      const result = res?.data ?? res ?? {};
      if (typeof result.success !== "undefined" && !result.success) {
        setJob((prev) => ({ ...prev, wishlist_status: !prev.wishlist_status }));
        console.warn("Wishlist toggle failed on server:", result);
      } else if (result?.data?.wishlist_status !== undefined) {
        setJob((prev) => ({
          ...prev,
          wishlist_status: Boolean(result.data.wishlist_status),
        }));
      }
    } catch (err) {
      setJob((prev) => ({ ...prev, wishlist_status: !prev.wishlist_status }));
      console.error("Error toggling wishlist:", err);
    } finally {
      setWishlistBusy(false);
    }
  };

  const handleApplyNow = async (e) => {
    e.preventDefault();
    if (!job || isApplying || job.is_applied_status) return;

    if (!ensureAuth()) return;

    const frontPaidVal =
      job.is_paid ??
      job.paid ??
      job.paid_status ??
      job.payment_required ??
      null;

    const isExplicitlyUnpaid =
      frontPaidVal === false ||
      frontPaidVal === 0 ||
      String(frontPaidVal).toLowerCase() === "false" ||
      String(frontPaidVal) === "0";

    if (isExplicitlyUnpaid) {
      alert(
        "You must complete payment before applying. Redirecting to payment."
      );
      //navigate(`/payment?job=${job.id}`);
      return;
    }

    setIsApplying(true);
    const priorApplied = job.is_applied_status;
    setJob((prev) => ({ ...prev, is_applied_status: true }));

    try {
      const jobId = job.id;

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
        setJob((prev) => ({ ...prev, is_applied_status: priorApplied }));
        alert(
          "You must complete payment before applying. Redirecting to payment."
        );
        navigate(`/payment?job=${jobId}`);
        return;
      }

      // check whether server says already applied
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
            setJob((prev) => ({ ...prev, is_applied_status: true }));
            setIsApplying(false);
            return;
          }
        }
      } catch {
        // ignore and continue to apply
      }

      // perform apply
      const applyFns = [
        AuthAPI.appliedjob,
        AuthAPI.applyToJob,
        AuthAPI.apply_job,
        AuthAPI.apply,
      ].filter(Boolean);
      const applyRes = await tryApiCall(applyFns, { job_id: jobId });
      const result = applyRes?.data ?? applyRes ?? {};

      if (typeof result.success !== "undefined" && !result.success) {
        setJob((prev) => ({ ...prev, is_applied_status: priorApplied }));
        alert(result?.message ?? "Apply failed.");
      } else {
        if (result?.data?.is_applied_status !== undefined) {
          setJob((prev) => ({
            ...prev,
            is_applied_status: Boolean(result.data.is_applied_status),
          }));
        } else {
          setJob((prev) => ({ ...prev, is_applied_status: true }));
        }
      }
    } catch (err) {
      setJob((prev) => ({ ...prev, is_applied_status: priorApplied }));
      console.error("Error applying to job:", err);
      alert("Apply failed. Please try again.");
    } finally {
      setIsApplying(false);
    }
  };

  // ---------- Video helpers ----------
  const ytId = useMemo(() => {
    const url = job?.video;
    if (!url || typeof url !== "string") return null;
    const m =
      url.match(
        /(?:youtube\.com\/(?:watch\?v=|embed\/|v\/|.*v=)|youtu\.be\/)([A-Za-z0-9_-]{11})/
      ) || url.match(/^([A-Za-z0-9_-]{11})$/);
    return m ? m[1] : null;
  }, [job?.video]);

  const isDirectVideo = useMemo(() => {
    const url = job?.video;
    if (!url) return false;
    return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
  }, [job?.video]);

  // ---------- small UI helpers ----------
  const Loader = () => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 220,
      }}
    >
      <div className="loader">Loading...</div>
    </div>
  );
  const NotFound = () => (
    <div style={{ textAlign: "center", padding: 40 }}>
      <h3>Job not found</h3>
      <p>We couldn't find the job you were looking for.</p>
    </div>
  );

  // ---------- Social icons:----------

  const socialIconClass = {
    twitter: "icon-twitter",
    linkedin: "icon-linkedin2",
    facebook: "icon-facebook",
    instagram: "icon-instagram1",
    youtube: "icon-youtube",
    pinterest: "icon-pinterest",
    website: "icon-link",
    link: "icon-link",
  };

  const detectSocialKeyFromUrl = (url, fallbackKey = "") => {
    if (!url || typeof url !== "string")
      return (fallbackKey || "website").toLowerCase();
    const u = url.toLowerCase();
    if (u.includes("linkedin.com")) return "linkedin";
    if (u.includes("twitter.com") || u.includes("x.com")) return "twitter";
    if (u.includes("facebook.com")) return "facebook";
    if (u.includes("instagram.com")) return "instagram";
    if (u.includes("youtube.com") || u.includes("youtu.be")) return "youtube";
    if (u.includes("pinterest.com")) return "pinterest";
    return (fallbackKey || "website").toLowerCase();
  };

  const normalizeSocials = (raw) => {
    if (!raw) return [];

    const cleanUrl = (v) => {
      if (typeof v !== "string") return "";
      v = v.trim();

      // remove everything before "http" (in case frontend added prefix)
      const httpIndex = v.indexOf("http");
      if (httpIndex > 0) v = v.slice(httpIndex);

      // ensure valid URL-like pattern
      if (!/^https?:\/\//i.test(v)) return "";
      return v;
    };

    let pairs = [];

    if (typeof raw === "object" && !Array.isArray(raw)) {
      pairs = Object.entries(raw)
        .map(([k, v]) => [String(k), cleanUrl(v)])
        .filter(([k, v]) => v && v.length);
    } else if (Array.isArray(raw)) {
      if (raw.length > 0 && Array.isArray(raw[0]) && raw[0].length >= 2) {
        pairs = raw
          .map(([k, v]) => [String(k), cleanUrl(v)])
          .filter(([k, v]) => v && v.length);
      } else {
        pairs = raw
          .filter((v) => typeof v === "string" && cleanUrl(v).length)
          .map((v, i) => [`link${i + 1}`, cleanUrl(v)]);
      }
    } else if (typeof raw === "string" && raw.trim().length) {
      const maybeMultiple = raw.split(/[,\n\r\s]+/).filter((s) => s);
      if (maybeMultiple.length > 1) {
        pairs = maybeMultiple
          .map((v, i) => [`link${i + 1}`, cleanUrl(v)])
          .filter(([k, v]) => v && v.length);
      } else {
        const cleaned = cleanUrl(raw);
        if (cleaned) pairs = [["website", cleaned]];
      }
    }

    const deduped = Array.from(
      new Map(pairs.map(([k, v]) => [v, [k, v]])).values()
    );
    return deduped.map(([k, v]) => [detectSocialKeyFromUrl(v, k), v]);
  };

  const rawSocials =
    job?.social_profiles ??
    job?.social ??
    job?.company_socials ??
    job?.employer_social_profiles ??
    job?.company_social ??
    null;

  const providedSocials = normalizeSocials(rawSocials);

  // company image fallback
  const companyImage = job?.company_logo || job?.user_image;

  // ---------- Contact form handlers ----------
  const onContactChange = (key, value) => {
    setContact((c) => ({ ...c, [key]: value }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();

    // validation
    if (!contact.subject?.trim() || !contact.message?.trim()) {
      return;
    }

    // check auth
    const token = getAuthToken();
    if (!token) {
      navigate("/login", { state: { from: window.location.pathname } });
      return;
    }

    const employerId =
      job?.employer_id ??
      job?.company_id ??
      job?.user_id ??
      job?.company?.id ??
      null;
    if (!employerId) {
      return;
    }

    const payload = {
      employer_id: Number(employerId),
      subject: contact.subject,
      message: contact.message,
    };

    try {
      setContactLoading(true);
      const resp = await AuthAPI.employer(payload); // maps to POST /employer-contact-us
      const data = resp?.data ?? resp;
      //toast.success(data?.message ?? "Message sent successfully");
      setContact({ subject: "", message: "" });
    } catch (err) {
      console.error("Contact submit error:", err);
      const msg =
        err?.response?.data?.message ??
        err?.message ??
        "Failed to send message";
      // toast.error(msg);
    } finally {
      setContactLoading(false);
    }
  };

  return (
    <>
      {/* mobile menu popup (unchanged) */}
      <div className="menu-mobile-popup py-8">
        <div className="modal-menu__backdrop" onClick={handleMobile}></div>
        <div className="widget-filter">
          <div className="mobile-header">
            <Link className="title-button-group" onClick={handleMobile}>
              <i className="icon-close" />
            </Link>
          </div>

          <div className="mobile-footer">
            <div className="icon-infor d-flex aln-center">
              <div className="icon">
                <span className="icon-call-calling">
                  <span className="path1" />
                  <span className="path2" />
                  <span className="path3" />
                  <span className="path4" />
                </span>
              </div>
              <div className="content">
                <p>Need help? 24/7</p>
                <h6>
                  <Link to="tel:0123456678">001-1234-88888</Link>
                </h6>
              </div>
            </div>
            <div className="wd-social d-flex aln-center">
              <ul className="list-social d-flex aln-center">
                <li>
                  <Link to="#">
                    <i className="icon-facebook" />
                  </Link>
                </li>
                <li>
                  <Link to="#">
                    <i className="icon-linkedin2" />
                  </Link>
                </li>
                <li>
                  <Link to="#">
                    <i className="icon-twitter" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Header4 clname="actJob1" handleMobile={handleMobile} />

      {/* TOP: loader / not found / job card */}
      {loading ? (
        <section className="form-sticky fixed-space">
          <div className="tf-container">
            <Loader />
          </div>
        </section>
      ) : !job ? (
        <section className="form-sticky fixed-space">
          <div className="tf-container">
            <NotFound />
          </div>
        </section>
      ) : (
        <>
          <section className="form-sticky fixed-space">
            <div className="tf-container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="wd-job-author2">
                    <div className="content-left">
                      <div className="thumb">
                        <img
                          src={companyImage}
                          alt="logo"
                          onError={(e) => e.currentTarget.src}
                        />
                      </div>
                      <div className="content">
                        <Link to="#" className="category">
                          {job.company_name || ""}
                        </Link>
                        <h6>
                          <Link to="#">
                            {job.title || ""} <span className="icon-bolt" />
                          </Link>
                        </h6>
                        <ul className="job-info">
                          <li>
                            <span className="icon-map-pin" />{" "}
                            <span>{job.location || ""}</span>
                          </li>
                          <li>
                            <span className="icon-calendar" />{" "}
                            <span>{job.working_days || ""}</span>
                          </li>
                        </ul>
                        <ul className="tags">
                          <li>
                            <Link to="#">{job.job_type || ""}</Link>
                          </li>
                          <li>
                            <Link to="#">{job.work_type || ""}</Link>
                          </li>
                          <li>
                            <Link to="#">{job.level || ""}</Link>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="content-right">
                      <div className="top">
                        <Link to="#" className="share">
                          <i className="icon-share2" />
                        </Link>

                        <Link
                          to="#"
                          className="wishlist"
                          onClick={handleWishlistToggle}
                          aria-disabled={wishlistBusy}
                        >
                          <i
                            className={`icon-heart ${
                              job.wishlist_status ? "active" : ""
                            }`}
                          />
                        </Link>

                        {job.is_applied_status ? (
                          <button className="btn btn-popup applied" disabled>
                            <i className="icon-send" /> Already Applied
                          </button>
                        ) : (
                          <button
                            className="btn btn-popup"
                            onClick={handleApplyNow}
                            disabled={isApplying}
                            title={isApplying ? "Applying..." : "Apply Now"}
                          >
                            <i className="icon-send" />
                            {isApplying ? "Applying..." : "Apply Now"}
                          </button>
                        )}
                      </div>

                      <div className="bottom">
                        <div className="gr-rating">
                          <p>{job.timings || ""}</p>
                        </div>
                        <div className="price">
                          <span className="icon-dollar" />
                          <p>
                            {job.salary_min
                              ? `$${job.salary_min.toLocaleString()}`
                              : ""}
                            {job.salary_min && job.salary_max ? " - " : ""}
                            {job.salary_max
                              ? `$${job.salary_max.toLocaleString()}`
                              : ""}
                            <span className="year">
                              /{job.salary_period || "year"}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* MAIN content */}
          <section className="inner-jobs-section">
            <div className="tf-container">
              <div className="row">
                <div className="col-lg-8">
                  <Tabs className="job-article tf-tab single-job">
                    <TabList className="menu-tab">
                      <Tab className="ct-tab">About</Tab>
                    </TabList>

                    <div className="content-tab">
                      <TabPanel className="inner-content animation-tab">
                        <h5>Full Job Description</h5>
                        {job.full_description ? (
                <div
                  className="prose prose-sm max-w-none text-foreground"
                  dangerouslySetInnerHTML={{ __html: job.full_description }}
                />
              ) : (
                <p className="text-sm text-muted-foreground">No description.</p>
              )}
   <p className="mg-19 mt-2">{job.about || "—"}</p>
                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 mb-8">
                     <li>
                        <h6>Minimum Expernice</h6>
                        <span>{job.min_experience || "—"}</span>
                        </li>
                        <li>
                           <h6>Job Location</h6>
                            <span className="icon-map-pin" />{" "}
                            <span>{job.job_location || ""}</span>
                          </li>
                          </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 mb-8">
                          <div>
                            <h6 className="font-semibold mb-2">
                              Skills Required:
                            </h6>
                            <ul className="list-disc list-inside text-gray-700">
                              <li>{job.skills_tools || "—"}</li>
                            </ul>
                          </div>

                          <div>
                            <h6 className="font-semibold mb-2">
                              Employment Type:
                            </h6>
                            <ul className="list-disc list-inside text-gray-700">
                              <li>
                                <Link to="#">{job.job_type || "—"}</Link>
                              </li>
                              <li>
                                <Link to="#">{job.work_type || "—"}</Link>
                              </li>
                              <li>
                                <Link to="#">{job.level || "—"}</Link>
                              </li>
                            </ul>
                          </div>

                          <div>
                            <h6 className="font-semibold mb-2">
                              Working Days:
                            </h6>
                            <ul className="list-disc list-inside text-gray-700">
                              <li>{job.working_days || "—"}</li>
                            </ul>
                          </div>

                          <div>
                            <h6 className="font-semibold mb-2">
                              Working Hours:
                            </h6>
                            <ul className="list-disc list-inside text-gray-700">
                              <li>{job.timings || "—"}</li>
                            </ul>
                          </div>

                          <div>
                            <h6 className="font-semibold mb-2">Salary:</h6>
                            <p className="text-gray-700">
                              {job.salary_min
                                ? `$${job.salary_min.toLocaleString()}`
                                : ""}
                              {job.salary_min && job.salary_max ? " - " : ""}
                              {job.salary_max
                                ? `$${job.salary_max.toLocaleString()}`
                                : ""}
                              <span className="text-sm opacity-75">
                                /{job.salary_period || "year"}
                              </span>
                            </p>
                          </div>

                          <div>
                            <h6 className="font-semibold mb-2">
                              Qualifications:
                            </h6>
                            <ul className="list-disc list-inside text-gray-700">
                              <li>{job.qualifications || "—"}</li>
                            </ul>
                          </div>
                        </div>

                        {/* Inline YouTube or fallback */}
                        {ytId ? (
                          <div
                            className="video-thumb"
                            style={{ marginTop: 16 }}
                          >
                            <div className="content-tab2">
                              <div className="inner">
                                <div
                                  className="thumb"
                                  style={{ position: "relative" }}
                                >
                                  {!isPlaying ? (
                                    <>
                                      <img
                                        src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                                        alt="Video thumbnail"
                                        style={{
                                          width: "100%",
                                          borderRadius: 8,
                                        }}
                                      />
                                      <button
                                        onClick={() => setIsPlaying(true)}
                                        style={{
                                          position: "absolute",
                                          top: "50%",
                                          left: "50%",
                                          transform: "translate(-50%, -50%)",
                                          background: "rgba(0,0,0,0.6)",
                                          border: "none",
                                          borderRadius: "50%",
                                          width: 64,
                                          height: 64,
                                          cursor: "pointer",
                                        }}
                                      >
                                        <i
                                          className="icon-play"
                                          style={{
                                            color: "white",
                                            fontSize: 24,
                                          }}
                                        />
                                      </button>
                                    </>
                                  ) : (
                                    <div
                                      style={{
                                        position: "relative",
                                        paddingBottom: "56.25%",
                                        height: 0,
                                      }}
                                    >
                                      <iframe
                                        title="employer-video"
                                        src={`https://www.youtube.com/embed/${ytId}?autoplay=1`}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        style={{
                                          position: "absolute",
                                          top: 0,
                                          left: 0,
                                          width: "100%",
                                          height: "100%",
                                          borderRadius: 8,
                                        }}
                                      />
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : isDirectVideo ? (
                          <div style={{ marginTop: 16 }}>
                            <video
                              src={job.video}
                              controls
                              playsInline
                              style={{ width: "100%", borderRadius: 8 }}
                            />
                          </div>
                        ) : job.video ? (
                          <div style={{ marginTop: 16 }}>
                            <VideoModal />
                          </div>
                        ) : null}

                        {/* <Gallery /> */}

                        {/* Related jobs list */}
                        <div className="related-job">
                          <h6>Related Jobs</h6>
                          {relatedLoading ? (
                            <div>Loading related jobs...</div>
                          ) : relatedJobs?.length ? (
                            relatedJobs.map((r) => (
                              <div key={r.id} className="features-job mg-bt-0">
                                <div className="job-archive-header">
                                  <div className="inner-box">
                                    <div className="logo-company">
                                      <img
                                        src={r.company_logo || r.user_image}
                                        alt="Company"
                                      />
                                    </div>
                                    <div className="box-content">
                                      <h4>
                                        <Link to={`/jobsingle_v1/${r.id}`}>
                                          {r.category_name || r.company_name}
                                        </Link>
                                      </h4>
                                      <h3>
                                        <Link to={`/jobsingle_v1/${r.id}`}>
                                          {r.title}
                                        </Link>
                                        <span className="icon-bolt" />
                                      </h3>
                                      <ul>
                                        <li>
                                          <span className="icon-map-pin" />
                                          {r.location || ""}
                                        </li>
                                        <li>
                                          <span className="icon-calendar" />
                                          {r.working_days || ""}
                                        </li>
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                                <div className="job-archive-footer">
                                  <div className="job-footer-left">
                                    <ul className="job-tag">
                                      <li>
                                        <Link to="#">{r.job_type}</Link>
                                      </li>
                                      <li>
                                        <Link to="#">{r.work_type}</Link>
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="job-footer-right">
                                    <div className="price">
                                      <span className="icon-dolar1" />
                                      <p>
                                        {r.salary_min ? `$${r.salary_min}` : ""}
                                        {r.salary_max
                                          ? ` - $${r.salary_max}`
                                          : ""}
                                        <span className="year">
                                          /{r.salary_period}
                                        </span>
                                      </p>
                                    </div>
                                    <p className="days">
                                      Deadline:{" "}
                                      {r.application_deadline
                                        ? String(r.application_deadline).split(
                                            "T"
                                          )[0]
                                        : "N/A"}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            ))
                          ) : (
                            <p>No related jobs found.</p>
                          )}
                        </div>
                      </TabPanel>
                    </div>
                  </Tabs>
                </div>

                <div className="col-lg-4">
                  <aside className="cv-form-details po-sticky job-sg single-stick">
                    <ul className="list-infor">
                      <li>
                        <div className="category">Website</div>
                         <div className="detail">
                      {job.company_website ? (
                        <a href={job.company_website} target="_blank" rel="noreferrer">
                          {job.company_website}
                        </a>
                      ) : (
                        "—"
                      )}
                    </div>
                      </li>
                      <li>
                        <div className="category">Industry</div>
                        <div className="detail">{job.industry || "—"}</div>
                      </li>
                      <li>
                        <div className="category">Company size</div>
                        <div className="detail">{job.company_size || "—"}</div>
                      </li>
                      <li>
                        <div className="category">Headquarters</div>
                        <div className="detail">{job.location || "—"}</div>
                      </li>
                      <li>
                        <div className="category">Founded</div>
                        <div className="detail">{job.founded_year || "—"}</div>
                      </li>
                    </ul>
                    {providedSocials.length > 0 && (
                      <div
                        className="wd-social d-flex aln-center"
                        style={{ marginTop: 12 }}
                      >
                        <span>Socials:</span>
                        <ul
                          className="list-social d-flex aln-center"
                          style={{ marginLeft: 8 }}
                        >
                          {providedSocials.map(([key, url]) => {
                            const iconClass =
                              socialIconClass[key.toLowerCase()] || "icon-link";
                            return (
                              <li key={url}>
                                <a href={url} target="_blank" rel="noreferrer">
                                  <i className={iconClass}></i>
                                </a>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}

                    <div className="form-job-single">
                      <h6>Contact Us</h6>
                      <form onSubmit={handleContactSubmit}>
                        <input
                          type="text"
                          placeholder="Subject"
                          value={contact.subject}
                          onChange={(e) =>
                            onContactChange("subject", e.target.value)
                          }
                          className="w-full mb-3 p-2 border rounded"
                        />
                        <textarea
                          placeholder="Message..."
                          value={contact.message}
                          onChange={(e) =>
                            onContactChange("message", e.target.value)
                          }
                          className="w-full mb-3 p-2 border rounded"
                          rows={5}
                        />
                        <button
                          className="tf-btn"
                          type="submit"
                          disabled={contactLoading}
                        >
                          {contactLoading ? "Sending..." : "Send Message"}
                        </button>
                      </form>
                    </div>
                  </aside>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      <Footer />
      <Gotop />
    </>
  );
}

export default Jobsingle_v1;
