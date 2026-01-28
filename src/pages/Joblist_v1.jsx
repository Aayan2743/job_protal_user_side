
// import React, { useState, useEffect } from "react";
// import Breadcrumb from "../components/breadcrumb";
// import Header4 from "../components/header/Header4";
// import JobSec1 from "../components/jobs/JobSec1";
// import Footer from "../components/footer";
// import FormSearch from "../components/formsearch";
// import Gotop from "../components/gotop";
// import { useSearchParams } from "react-router-dom";
// import { AuthAPI } from "../api/AuthAPI";

// function Joblist_v1() {
//   const [toggle, setToggle] = useState({ key: "", status: false });
//   const [isShowMobile, setShowMobile] = useState(false);

//   const [jobs, setJobs] = useState([]); // Jobs state
//   const [loading, setLoading] = useState(true);

//   const [searchParams, setSearchParams] = useSearchParams();

//   const initialSearch = searchParams.get("search") || "";
//   const initialCountry = searchParams.get("country_id") || "";
//     console.log("initialSearch",initialSearch)
//   const fetchJobs = async (query = {}) => {
//     setLoading(true);
//     try {
//       console.log("fetchJobs called with query:", query);

//       const response = await AuthAPI.getalljobs(query);

//       const data = response?.data?.data ?? [];
//       setJobs(data);
//       console.log("jobs fetched:", data);
//     } catch (error) {
//       console.error("Error fetching jobs:", error);
//       setJobs([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // const handleSearch = (query) => {
//   //   console.log("handleSearch called with:", query);

//   //   const qs = {};
//   //   if (query.search) qs.search = query.search;
//   //   if (query.country_id) qs.country_id = query.country_id;
//   //   if (query.category_id) qs.category_id = query.category_id;
//   //   if (query.job_type) qs.job_type = query.job_type;
//   //   if (query.work_type) qs.work_type = query.work_type;
//   //   if (query.level) qs.level = query.level;
//   //   if (query.salary_period) qs.salary_period = query.salary_period;
//   //   if (query?.experience) qs.min_experience = query.experience;

//   //   setSearchParams(qs, { replace: false });

//   //   fetchJobs(qs);
//   // };

//   // useEffect(() => {
//   //   const q = {};
//   //   const s = searchParams.get("search");
//   //   const c = searchParams.get("country_id");
//   //   const category = searchParams.get("category_id");
//   //   const job_type = searchParams.get("job_type");
//   //   const work_type = searchParams.get("work_type");
//   //   const level = searchParams.get("level");
//   //   const salary_period = searchParams.get("salary_period");
//   //   const experience = searchParams.get("experience");

//   //   if (s) q.search = s;
//   //   if (c) q.country_id = c;
//   //   if (category) q.category_id = category;
//   //   if (job_type) q.job_type = job_type;
//   //   if (work_type) q.work_type = work_type;
//   //   if (level) q.level = level;
//   //   if (salary_period) q.salary_period = salary_period;
//   //   if(experience) q.min_experience = experience

//   //   // log what's coming from the URL on first load
//   //   console.log("Initial URL params (on mount):", {
//   //     search: s || "",
//   //     country_id: c || "",
//   //     category_id: category || "",
//   //     job_type: job_type || "",
//   //     work_type: work_type || "",
//   //     level: level || "",
//   //     salary_period: salary_period || "",
//   //   });

//   //   fetchJobs(q);
//   // }, []); 

//   // useEffect(() => {
//   //   const s = searchParams.get("search") || "";
//   //   const c = searchParams.get("country_id") || "";
//   //   const category = searchParams.get("category_id") || "";
//   //   const job_type = searchParams.get("job_type") || "";
//   //   const work_type = searchParams.get("work_type") || "";
//   //   const level = searchParams.get("level") || "";
//   //   const salary_period = searchParams.get("salary_period") || "";
//   //   const experience = searchParams.get("experience") || ""
//   //   console.log("URL params changed:", {
//   //     search: s,
//   //     country_id: c,
//   //     category_id: category,
//   //     job_type,
//   //     work_type,
//   //     level,
//   //     salary_period,
//   //   });

//   //   const q = {};
//   //   if (s) q.search = s;
//   //   if (c) q.country_id = c;
//   //   if (category) q.category_id = category;
//   //   if (job_type) q.job_type = job_type;
//   //   if (work_type) q.work_type = work_type;
//   //   if (level) q.level = level;
//   //   if (salary_period) q.salary_period = salary_period;
//   //   if (experience) q.min_experience = experience
//   //   fetchJobs(q);
//   // }, [searchParams]);
//     const handleSearch = (query) => {
//     console.log("handleSearch called with:", query);

//     const qs = {};
//     if (query.search) qs.search = query.search;
//     if (query.country_id) qs.country_id = query.country_id;
//     if (query.category_id) qs.category_id = query.category_id;
//     if (query.job_type) qs.job_type = query.job_type;
//     if (query.work_type) qs.work_type = query.work_type;
//     if (query.level) qs.level = query.level;
//     if (query.salary_period) qs.salary_period = query.salary_period;
//     // unify parameter name to min_experience in the URL
//     if (query?.experience) qs.min_experience = query.experience;

//     setSearchParams(qs, { replace: false });

//     fetchJobs(qs);
//   };

//   // initial mount: read the URL params and fetch
//   useEffect(() => {
//     const q = {};
//     const s = searchParams.get("search");
//     const c = searchParams.get("country_id");
//     const category = searchParams.get("category_id");
//     const job_type = searchParams.get("job_type");
//     const work_type = searchParams.get("work_type");
//     const level = searchParams.get("level");
//     const salary_period = searchParams.get("salary_period");
//     // <-- read min_experience from URL (was "experience" before)
//     const min_experience = searchParams.get("min_experience");

//     if (s) q.search = s;
//     if (c) q.country_id = c;
//     if (category) q.category_id = category;
//     if (job_type) q.job_type = job_type;
//     if (work_type) q.work_type = work_type;
//     if (level) q.level = level;
//     if (salary_period) q.salary_period = salary_period;
//     if (min_experience) q.min_experience = min_experience;

//     console.log("Initial URL params (on mount):", {
//       search: s || "",
//       country_id: c || "",
//       category_id: category || "",
//       job_type: job_type || "",
//       work_type: work_type || "",
//       level: level || "",
//       salary_period: salary_period || "",
//       min_experience: min_experience || "",
//     });

//     fetchJobs(q);
//   }, []); 

//   // watch URL params changes
//   useEffect(() => {
//     const s = searchParams.get("search") || "";
//     const c = searchParams.get("country_id") || "";
//     const category = searchParams.get("category_id") || "";
//     const job_type = searchParams.get("job_type") || "";
//     const work_type = searchParams.get("work_type") || "";
//     const level = searchParams.get("level") || "";
//     const salary_period = searchParams.get("salary_period") || "";
//     // <-- read min_experience from URL (was "experience" before)
//     const min_experience = searchParams.get("min_experience") || "";

//     console.log("URL params changed:", {
//       search: s,
//       country_id: c,
//       category_id: category,
//       job_type,
//       work_type,
//       level,
//       salary_period,
//       min_experience,
//     });

//     const q = {};
//     if (s) q.search = s;
//     if (c) q.country_id = c;
//     if (category) q.category_id = category;
//     if (job_type) q.job_type = job_type;
//     if (work_type) q.work_type = work_type;
//     if (level) q.level = level;
//     if (salary_period) q.salary_period = salary_period;
//     if (min_experience) q.min_experience = min_experience;

//     fetchJobs(q);
//   }, [searchParams]);

//   const handleToggle = (key) => {
//     if (toggle.key === key) {
//       setToggle({ status: false });
//     } else {
//       setToggle({ status: true, key });
//     }
//   };

//   const handleMobile = () => {
//     const getMobile = document.querySelector(".menu-mobile-popup");
//     setShowMobile(!isShowMobile);
//     !isShowMobile
//       ? getMobile.classList.add("modal-menu--open")
//       : getMobile.classList.remove("modal-menu--open");
//   };

//   return (
//     <>
//       <div className="menu-mobile-popup">
//         <div className="modal-menu__backdrop" onClick={handleMobile}></div>
//       </div>
//       <Header4 clname="actJob1" handleMobile={handleMobile} />
//       <Breadcrumb title="Find Jobs" className="breadcrumb-section" />

//       <FormSearch
//         onSearch={handleSearch}
//         initialSearchText={initialSearch}
//         initialCountryId={initialCountry}
//       />

//       <JobSec1 data={jobs} loading={loading} />
//       <Footer />
//       <Gotop />
//     </>
//   );
// }

// export default Joblist_v1;




import React, { useState, useEffect, useRef } from "react";
import Breadcrumb from "../components/breadcrumb";
import Header4 from "../components/header/Header4";
import JobSec1 from "../components/jobs/JobSec1";
import Footer from "../components/footer";
import FormSearch from "../components/formsearch";
import Gotop from "../components/gotop";
import { useSearchParams } from "react-router-dom";
import { AuthAPI } from "../api/AuthAPI";

function Joblist_v1() {
  const [toggle, setToggle] = useState({ key: "", status: false });
  const [isShowMobile, setShowMobile] = useState(false);

  const [jobs, setJobs] = useState([]); // Jobs state
  const [loading, setLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();

  // refs for preventing double fetch in StrictMode + tracking controller
  const didFetchRef = useRef(false);
  const controllerRef = useRef(null);

  // read initial values for passing into FormSearch props
  const initialSearch = searchParams.get("search") || "";
  const initialCountry = searchParams.get("country_id") || "";

  const fetchJobs = async (query = {}, signal = null) => {
    setLoading(true);

    try {
      // If you use fetch internally in AuthAPI, pass { signal } into it.
      // If AuthAPI is axios, modern axios accepts { signal } as well.
      const response = await AuthAPI.getalljobs({ ...query, signal });

      const data = response?.data?.data ?? [];
      setJobs(data);
    } catch (error) {
      // ignore abort errors silently
      if (error?.name === "AbortError") {
        // aborted
        console.log("fetchJobs aborted");
      } else {
        console.error("Error fetching jobs:", error);
        setJobs([]);
      }
    } finally {
      setLoading(false);
    }
  };

  // IMPORTANT: only set search params in the handler.
  // Do NOT call fetchJobs here — the effect that watches searchParams will run once and fetch.
  const handleSearch = (query) => {
    const qs = {};
    if (query.search) qs.search = query.search;
    if (query.country_id) qs.country_id = query.country_id;
    if (query.category_id) qs.category_id = query.category_id;
    if (query.job_type) qs.job_type = query.job_type;
    if (query.work_type) qs.work_type = query.work_type;
    if (query.level) qs.level = query.level;
    if (query.salary_period) qs.salary_period = query.salary_period;
    // unify param
    if (query?.experience) qs.min_experience = query.experience;

    // update URL params only. the effect below will handle the fetch.
    setSearchParams(qs, { replace: false });
  };

  // Single effect: watch searchParams and fetch.
  useEffect(() => {
    // In dev StrictMode useEffect runs twice — didFetchRef prevents duplicate *real* fetches.
    // We still allow abort+ref reset on unmount.
    // We will call fetchJobs whenever searchParams change, but ensure only one active fetch at a time.

    // cancel previous controller if any
    if (controllerRef.current) {
      try {
        controllerRef.current.abort();
      } catch (e) {
        // ignore
      }
      controllerRef.current = null;
    }

    const controller = new AbortController();
    controllerRef.current = controller;
    const signal = controller.signal;

    // build query from URL params
    const q = {};
    const s = searchParams.get("search");
    const c = searchParams.get("country_id");
    const category = searchParams.get("category_id");
    const job_type = searchParams.get("job_type");
    const work_type = searchParams.get("work_type");
    const level = searchParams.get("level");
    const salary_period = searchParams.get("salary_period");
    const min_experience = searchParams.get("min_experience");

    if (s) q.search = s;
    if (c) q.country_id = c;
    if (category) q.category_id = category;
    if (job_type) q.job_type = job_type;
    if (work_type) q.work_type = work_type;
    if (level) q.level = level;
    if (salary_period) q.salary_period = salary_period;
    if (min_experience) q.min_experience = min_experience;

    console.log("Fetching jobs for params:", q);

    // Prevent duplicate runs in dev StrictMode — first render will set didFetchRef:false -> run
    // second strict-mode run will hit didFetchRef true and avoid double calling fetchJobs.
    if (didFetchRef.current) {
      // If you still want to allow refetches when searchParams actually changed between user actions
      // (which is the normal case), we should still fetch. So we only guard against double-run *without* param change.
      // To handle React StrictMode double-run reliably, we'll allow the first call and ignore an immediate duplicate.
      // The simplest approach is: if there is already an active controller and it was created very recently,
      // avoid making the same request immediately. We'll rely on didFetchRef below.
    }

    // quick de-bounce-ish guard: if we just fetched (didFetchRef true), schedule the fetch anyway but still call it.
    // Simpler: use didFetchRef to avoid the immediate duplicate run in StrictMode.
    if (!didFetchRef.current) {
      didFetchRef.current = true;
      fetchJobs(q, signal).finally(() => {
        // allow later fetches (from real param changes) — reset didFetchRef after a short tick.
        // This ensures we only block the accidental double-invoke in StrictMode startup.
        setTimeout(() => {
          didFetchRef.current = false;
        }, 50);
      });
    } else {
      // If didFetchRef was true but params changed (user action), still fetch.
      // This branch likely won't be reached in StrictMode; but safe-guard:
      fetchJobs(q, signal);
    }

    return () => {
      // cleanup: abort this controller on effect re-run / unmount
      try {
        controller.abort();
      } catch (e) {}
      controllerRef.current = null;
    };
    // watch searchParams (object identity updates when query string changes)
  }, [searchParams]);

  // toggles and mobile handler
  const handleToggle = (key) => {
    if (toggle.key === key) {
      setToggle({ status: false });
    } else {
      setToggle({ status: true, key });
    }
  };

  const handleMobile = () => {
    const getMobile = document.querySelector(".menu-mobile-popup");
    setShowMobile(!isShowMobile);
    !isShowMobile
      ? getMobile.classList.add("modal-menu--open")
      : getMobile.classList.remove("modal-menu--open");
  };

  return (
    <>
      <div className="menu-mobile-popup">
        <div className="modal-menu__backdrop" onClick={handleMobile}></div>
      </div>
      <Header4 clname="actJob1" handleMobile={handleMobile} />
      <Breadcrumb title="Find Jobs" className="breadcrumb-section" />

      <FormSearch
        onSearch={handleSearch}
        initialSearchText={initialSearch}
        initialCountryId={initialCountry}
      />

      <JobSec1 data={jobs} loading={loading} />
      <Footer />
      <Gotop />
    </>
  );
}

export default Joblist_v1;
