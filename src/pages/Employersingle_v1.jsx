
// Employersingle_v1.jsx
import React, { useState, useRef, useEffect } from "react";
import PropTypes from "prop-types";
import Footer from "../components/footer";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import Gotop from "../components/gotop";
import { Collapse } from "react-collapse";
import logo from "../assets/images/logo.png";
import Header4 from "../components/header/Header4";
import Video from "../components/popup/Video";
import Gallery from "../components/popup/Gallery";
//import { toast } from "sonner";
import { AuthAPI } from "../api/AuthAPI";

Employersingle_v1.propTypes = {};

function Employersingle_v1() {
  const { id } = useParams();
  const navigate = useNavigate();
  const progressRef = useRef();
  const [toggle, setToggle] = useState({ key: "", status: false });
  const [isShowMobile, setShowMobile] = useState(false);

  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [employer, setEmployer] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Contact form state
  const [contact, setContact] = useState({
    subject: "",
    message: "",
  });
  const [contactLoading, setContactLoading] = useState(false);

  const handleToggle = (key) => {
    if (toggle.key === key) setToggle({ status: false });
    else setToggle({ status: true, key });
  };

  const handleMobile = () => {
    const getMobile = document.querySelector(".menu-mobile-popup");
    setShowMobile(!isShowMobile);
    if (!isShowMobile) getMobile?.classList.add("modal-menu--open");
    else getMobile?.classList.remove("modal-menu--open");
  };

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setNotFound(true);
      return;
    }

    let mounted = true;
    const controller = new AbortController();

    const fetchEmployer = async () => {
      setLoading(true);
      setNotFound(false);
      try {
        const res = await fetch(
          `https://api-rigworlds.nearbydoctors.in/api/web/get-employer-details/${id}`,
          { signal: controller.signal }
        );

        if (!res.ok) {
          if (mounted) {
            setNotFound(true);
            setEmployer(null);
            setLoading(false);
          }
          return;
        }

        const json = await res.json();
        const payload = json?.data ?? json;

        if (!payload || typeof payload !== "object" || Object.keys(payload).length === 0) {
          if (mounted) {
            setNotFound(true);
            setEmployer(null);
            setLoading(false);
          }
          return;
        }

        // Map common field names to a unified shape
        const mapped = {
          company_name:
            payload.company_name ?? payload.companyName ?? payload.employer_name ?? null,
          company_website: payload.company_website ?? payload.employer_website ?? null,
          industry: payload.employer_industry ?? payload.industry ?? null,
          company_size: payload.employer_size ?? payload.company_size ?? null,
          location: payload.employer_location ?? payload.location ?? null,
          headquarters: payload.headquarters ?? null,
          founded_year: payload.founded_year ?? payload.foundedYear ?? null,
          about: payload.employer_about ?? payload.about ?? null,
          video: payload.employer_video ?? payload.video ?? null,
          social_profiles:
            payload.employer_social_profiles ?? payload.social_profiles ?? payload.social ?? {},
          email: payload.employer_email ?? payload.email ?? null,
          phone: payload.employer_phone ?? payload.phone ?? null,
          image:
            payload.company_logo ??
            payload.logo ??
            payload.image ??
            payload.user_image ??
            null,
        };

        if (mounted) {
          setEmployer(mapped);
          setLoading(false);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Failed to fetch employer:", err);
          if (mounted) {
            setNotFound(true);
            setEmployer(null);
            setLoading(false);
          }
        }
      }
    };

    fetchEmployer();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [id]);

  // helper: extract youtube id from common youtube urls
  const parseYouTubeId = (url) => {
    if (!url || typeof url !== "string") return null;
    const short = url.match(/youtu\.be\/([^\?&/]+)/);
    if (short && short[1]) return short[1];
    const watch = url.match(/[?&]v=([^&]+)/);
    if (watch && watch[1]) return watch[1];
    const embed = url.match(/\/embed\/([^\?&/]+)/);
    if (embed && embed[1]) return embed[1];
    return null;
  };


  const onContactChange = (key, value) => {
    setContact((c) => ({ ...c, [key]: value }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();

    if (!contact.subject?.trim() || !contact.message?.trim()) {
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const payload = {
      employer_id: Number(id),
      subject: contact.subject,
      message: contact.message,
    };

    try {
      setContactLoading(true);
      const resp = await AuthAPI.employer(payload);

      const data = resp?.data ?? resp;

      setContact({ subject: "", message: "" });
    } catch (err) {
      console.error("Contact submit error:", err);
      const msg = err?.response?.data?.message ?? err?.message ?? "Failed to send message";
    } finally {
      setContactLoading(false);
    }
  };

  // --- UI: loading / not found ---
  if (loading) {
    return (
      <>
        <Header4 clname="actEm2" handleMobile={handleMobile} />
        <div className="tf-container" style={{ padding: 80 }}>
          <p>Loading employer details...</p>
        </div>
        <Footer />
      </>
    );
  }

  if (notFound || !employer) {
    return (
      <>
        <Header4 clname="actEm2" handleMobile={handleMobile} />
        <div className="tf-container" style={{ padding: 80 }}>
          <p style={{ color: "red" }}>Employer not found.</p>
          <Link to="/employers_v1">Back to employers</Link>
        </div>
        <Footer />
      </>
    );
  }

  const companyImage =
    typeof employer.image === "string" && employer.image.length > 0
      ? employer.image
      : require("../assets/fakeData/1.jpeg");

// --- Social icon mapping: key => icon class (expanded fallback) ---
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

// helper: pick social key by inspecting URL (domain) or fallback to provided key
const detectSocialKeyFromUrl = (url, fallbackKey = "") => {
  if (!url || typeof url !== "string") return (fallbackKey || "website").toLowerCase();
  const u = url.toLowerCase();

  if (u.includes("linkedin.com")) return "linkedin";
  if (u.includes("twitter.com") || u.includes("x.com")) return "twitter";
  if (u.includes("facebook.com")) return "facebook";
  if (u.includes("instagram.com")) return "instagram";
  if (u.includes("youtube.com") || u.includes("youtu.be")) return "youtube";
  if (u.includes("pinterest.com")) return "pinterest";

  // fallback: try using the fallbackKey if sensible
  if (fallbackKey && typeof fallbackKey === "string") {
    const fk = fallbackKey.toLowerCase();
    if (fk.includes("linkedin")) return "linkedin";
    if (fk.includes("twitter") || fk.includes("x")) return "twitter";
    if (fk.includes("facebook")) return "facebook";
    if (fk.includes("instagram")) return "instagram";
    if (fk.includes("youtube")) return "youtube";
    if (fk.includes("pinterest")) return "pinterest";
  }

  return (fallbackKey || "website").toLowerCase();
};

// normalize + detect + dedupe (preserve all backend items)
const normalizeSocials = (raw) => {
  if (!raw) return [];

  // small URL cleaner: keep only http(s) urls
  const cleanUrl = (v) => {
    if (typeof v !== "string") return "";
    let s = v.trim();

    // Trim anything before http(s) (sometimes API returns "Website: https://...")
    const httpIndex = s.indexOf("http");
    if (httpIndex > 0) s = s.slice(httpIndex);

    if (!/^https?:\/\//i.test(s)) return "";
    return s;
  };

  let pairs = [];

  // object of named keys: { twitter: "...", website: "..." }
  if (typeof raw === "object" && !Array.isArray(raw)) {
    pairs = Object.entries(raw)
      .map(([k, v]) => [String(k), String(v ?? "").trim()])
      .map(([k, v]) => [String(k), cleanUrl(v)])
      .filter(([k, v]) => v && v.length);
  } else if (Array.isArray(raw)) {
    // array of pairs: [ ["twitter","..."], ["facebook","..."] ]
    if (raw.length > 0 && Array.isArray(raw[0]) && raw[0].length >= 2) {
      pairs = raw
        .map(([k, v]) => [String(k), cleanUrl(String(v ?? ""))])
        .filter(([k, v]) => v && v.length);
    } else {
      // array of URL strings: ["https://..."]
      pairs = raw
        .filter((v) => typeof v === "string" && cleanUrl(v).length)
        .map((v, i) => [`link${i + 1}`, cleanUrl(v)]);
    }
  } else if (typeof raw === "string" && raw.trim().length) {
    // single string: either 1 url or many space/comma separated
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

  // dedupe by URL (keep first occurrence)
  const deduped = Array.from(
    new Map(pairs.map(([k, v]) => [v, [k, v]])).values()
  );

  // map to final normalized entries with detected keys
  const normalized = deduped.map(([k, v]) => {
    const detected = detectSocialKeyFromUrl(v, k);
    return [detected, v];
  });

  // Return all (do not arbitrarily limit). The UI will render as many icons as returned.
  return normalized;
};

// usage
const providedSocials = normalizeSocials(employer.social_profiles);
  const ytId = parseYouTubeId(employer.video);

  return (
    <>
      <div className="menu-mobile-popup py-8">
        <div className="modal-menu__backdrop" onClick={handleMobile}></div>
        <div className="widget-filter">
          <div className="mobile-header">
            <div id="logo" className="logo">
              <Link to="/">
                <img className="site-logo" src={logo} alt="Image" />
              </Link>
            </div>
            <Link className="title-button-group" onClick={handleMobile}>
              <i className="icon-close"></i>
            </Link>
          </div>
        </div>
      </div>

      <Header4 clname="actEm2" handleMobile={handleMobile} />

      <section className="form-sticky fixed-space">
        <div className="tf-container">
          <div className="row">
            <div className="col-lg-12">
              <div className="wd-job-author stc-em">
                <div className="inner-job-left">
                  <img
                    src={companyImage}
                    alt={employer.company_name || "Company"}
                    className="logo-company"
                   
                  />
                  <div className="content">
                    <h3>
                      <span>{employer.company_name ?? "—"}</span>
                      &nbsp;<span className="icon-bolt"></span>
                    </h3>
                    <div className="job-info">
                      <span className="icon-map-pin"></span>
                      <span>{employer.location ?? "—"}</span>
                    </div>
                    <div className="group-btn">
                      <button className="tf-btn">Follow</button>
                      <Link to={`/joblist_v1?employer=${encodeURIComponent(employer.company_name || "")}`}>
                        <button className="tf-btn">View jobs</button>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="inner-job-right">
                  <span className="icon-share2"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-employer-section">
        <div className="tf-container">
          <div className="row">
            <div className="col-lg-8">
              <Tabs className="job-article tf-tab single-job single-employer">
                <TabList className="menu-tab">
                  <Tab className="ct-tab">About</Tab>
                </TabList>

                <div className="content-tab">
                  <TabPanel className="inner-content animation-tab">
                    <h5>About Company</h5>
                    <p>{employer.about ?? "—"}</p>

                    {ytId ? (
                      <div className="video-thumb" style={{ marginTop: 16 }}>
                        <div className="content-tab2">
                          <div className="inner">
                            <div className="thumb" style={{ position: "relative" }}>
                              {!isPlaying ? (
                                <>
                                  <img
                                    src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                                    alt="Video thumbnail"
                                    style={{ width: "100%", borderRadius: 8 }}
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
                                    <i className="icon-play" style={{ color: "white", fontSize: 24 }} />
                                  </button>
                                </>
                              ) : (
                                <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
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
                    ) : employer.video ? (
                      <div style={{ marginTop: 16 }}>
                        <Video videoUrl={employer.video} />
                      </div>
                    ) : null}
                  </TabPanel>
                </div>
              </Tabs>
            </div>

            <div className="col-lg-4">
              <div className="cv-form-details po-sticky job-sg single-stick">
                <ul className="list-infor">
                  <li>
                    <div className="category">Website</div>
                    <div className="detail">
                      {employer.company_website ? (
                        <a href={employer.company_website} target="_blank" rel="noreferrer">
                          {employer.company_website}
                        </a>
                      ) : (
                        "—"
                      )}
                    </div>
                  </li>
                  <li>
                    <div className="category">Email</div>
                    <div className="detail">{employer.email ?? "—"}</div>
                  </li>
                  <li>
                    <div className="category">Industry</div>
                    <div className="detail">{employer.industry ?? "—"}</div>
                  </li>
                  <li>
                    <div className="category">Company size</div>
                    <div className="detail">{employer.company_size ?? "—"}</div>
                  </li>
                  <li>
                    <div className="category">Headquarters</div>
                    <div className="detail">{employer.headquarters ?? "—"}</div>
                  </li>
                  <li>
                    <div className="category">Founded</div>
                    <div className="detail">{employer.founded_year ?? "—"}</div>
                  </li>
                </ul>

               {providedSocials.length > 0 && (
  <div className="wd-social d-flex aln-center" style={{ marginTop: 12 }}>
    <span>Socials:</span>
    <ul className="list-social d-flex aln-center" style={{ marginLeft: 8 }}>
      {providedSocials.map(([key, url]) => {
        const iconClass = socialIconClass[key.toLowerCase()] || "icon-link";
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



                <div className="form-job-single" style={{ marginTop: 16 }}>
                  <h6>Contact Us</h6>
                  <form onSubmit={handleContactSubmit}>
                    <input
                      type="text"
                      placeholder="Subject"
                      value={contact.subject}
                      onChange={(e) => onContactChange("subject", e.target.value)}
                      className="w-full mb-3 p-2 border rounded"
                    />
                    <textarea
                      placeholder="Message..."
                      value={contact.message}
                      onChange={(e) => onContactChange("message", e.target.value)}
                      className="w-full mb-3 p-2 border rounded"
                      rows={5}
                    ></textarea>
                    <button className="tf-btn" type="submit" disabled={contactLoading}>
                      {contactLoading ? "Sending..." : "Send Message"}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <Gotop />
    </>
  );
}

export default Employersingle_v1;
