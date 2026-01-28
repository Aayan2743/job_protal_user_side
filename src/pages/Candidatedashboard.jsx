import React, { useEffect, useState } from "react";
import {
  NavLink,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";
import {
  User,
  LayoutDashboard,
  Briefcase,
  Menu,
  X as XIcon,
  ArrowLeft,
  Heart,
} from "lucide-react";
import DashboardHome from "./CandidatesPages/DashboardHome";
import Profile from "./CandidatesPages/Profile";
import AppliedJobs from "./CandidatesPages/AppliedJobs";
import Wishlist from "./CandidatesPages/Wishlist";
import Header from "../components/header/Header4";
import Footer from "../components/footer";
import { getToken } from "../utils/auth";
import { AuthAPI } from "../api/AuthAPI";

export default function Candidatedashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collapsed] = useState(false); // kept for possible future use
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    total_applied_jobs: 0,
    total_wishlist_jobs: 0,
  });
  const [loading, setLoading] = useState(false);

  // new state for profile-score API
  const [profileScore, setProfileScore] = useState(null);
  const [profileScoreLoading, setProfileScoreLoading] = useState(false);

  const HEADER_HEIGHT = 64;

  useEffect(() => {
    const token = getToken();
    if (!token) navigate("/login");
  }, [navigate]);


  useEffect(() => setDrawerOpen(false), [location.pathname]);

 useEffect(() => {
  const fetch = async () => {
    try {
      setLoading(true);
      setProfileScoreLoading(true);

      console.log("[CAND DASH] fetching user, dashboard & profile-score");

      const promises = [
        AuthAPI.getMyDetails(),
        AuthAPI.dashboard(),
        typeof AuthAPI. getprofilestat === "function"
          ? AuthAPI. getprofilestat()
          : Promise.resolve({ data: { success: false, message: "getProfileStat not implemented" } }),
      ];

      const [resUser, resDashboard, resProfileScore] = await Promise.all(promises);

      console.log("[CAND DASH] resUser:", resUser);
      console.log("[CAND DASH] resDashboard:", resDashboard);
      console.log("[CAND DASH] resProfileScore:", resProfileScore);

      if (resUser?.data?.success) setUser(resUser.data.data);
      else console.warn("getMyDetails failed or returned success:false", resUser?.data);

      if (resDashboard?.data?.success) {
        setStats(resDashboard.data.data.counts || {});
      } else console.warn("dashboard() failed", resDashboard?.data);

      if (resProfileScore?.data?.success) {
        setProfileScore(resProfileScore.data.data);
        if (resProfileScore.data.data?.profile_score !== undefined) {
          setUser((prev) => ({ ...(prev || {}), profile_completion: resProfileScore.data.data.profile_score }));
        }
      } else {
        console.warn("getProfileStat failed or not implemented", resProfileScore?.data);
      }
    } catch (err) {
      console.error("Error loading profile/stats/score", err);
    } finally {
      setLoading(false);
      setProfileScoreLoading(false);
    }
  };
  fetch();
}, []);


  const navLinkClass = (isActive) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-all duration-200 ${
      isActive
        ? "bg-emerald-500 text-white shadow-md transform scale-[1.01]"
        : "text-slate-700 hover:bg-slate-100"
    }`;

 const ProfileCard = ({ compact = false, onNavigate }) => {
  const img = user?.image || "https://i.pravatar.cc/100?img=12";
  const name = (user?.name || "User").toUpperCase();
  const title = user?.designation || user?.headline || "Candidate";

  // prefer server-provided profile_score, fallback to user.profile_completion
  const rawCompletion =
    profileScore?.profile_score ?? user?.profile_completion ?? 0;

  const completion = Math.min(Math.max(rawCompletion, 0), 100); // clamp 0–100
  const progressLabel =
    profileScore?.progress_label || `${completion}% complete`;

  // circle math (r = 32 like before)
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const dash = (completion / 100) * circumference;

  // ✅ color ranges
  const getRingColor = () => {
    if (completion < 50) return "#EF4444"; // red-500
    if (completion < 80) return "#FACC15"; // yellow-400
    return "#22C55E";                      // green-500
  };

  // (optional) text color to match the ring
  const percentageTextClass =
    completion < 50
      ? "text-red-500"
      : completion < 80
      ? "text-yellow-500"
      : "text-green-500";

  return (
    <div
      className={`p-5 ${
        compact ? "px-4 py-4" : "px-6 py-6"
      } rounded-2xl shadow-sm`}
    >
      <div className="flex items-center gap-4">
        <div className="relative w-16 h-16 flex-none">
          {/* Progress ring */}
          <svg
            className="absolute -top-1 -left-1"
            width="72"
            height="72"
            viewBox="0 0 72 72"
            fill="none"
          >
            {/* background circle */}
            <circle
              cx="36"
              cy="36"
              r={radius}
              stroke="#E6E6E6"
              strokeWidth="4"
            />
            {/* progress circle with dynamic color */}
            <circle
              cx="36"
              cy="36"
              r={radius}
              stroke={getRingColor()}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${dash} ${circumference}`}
              transform="rotate(-90 36 36)"
              style={{
                transition: "stroke-dasharray 0.4s ease, stroke 0.3s ease",
              }}
            />
          </svg>

          <img
            src={img}
            alt="avatar"
            className="w-14 h-14 rounded-full object-cover relative z-10 border-2 border-white shadow-sm"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="text-sm text-slate-500">Hello</div>
          <div className="truncate">
            <div className="text-sm sm:text-base font-semibold text-slate-900 leading-tight">
              {name}
            </div>
            <div className="text-xs text-slate-400 truncate">{title}</div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <div className="text-xs text-slate-400">Profile completeness</div>
          <div
            className={`text-sm font-semibold mt-1 ${percentageTextClass}`}
          >
            {completion}%
          </div>
          <div className="text-xs text-slate-400 mt-1 truncate">
            {progressLabel}
          </div>
        </div>

        <div className="flex flex-col items-end">
          <button
            onClick={() => {
              if (onNavigate) onNavigate("/candidate-dashboard/profile");
            }}
            className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-md text-sm font-semibold shadow-sm"
          >
            View profile
          </button>

          {!compact && profileScore && (
            <div className="mt-3 text-xs text-slate-500 text-right">
              <div className="mb-1">
                Filled: {profileScore.filled_sections?.length ?? 0}
              </div>
              {profileScore.missing_sections?.length > 0 ? (
                <div className="text-rose-500">
                  Missing: {profileScore.missing_sections.join(", ")}
                </div>
              ) : (
                <div className="text-emerald-600">All sections filled</div>
              )}
            </div>
          )}

          {profileScoreLoading && (
            <div className="mt-2 text-xs text-slate-400">
              Loading score...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex flex-col">
      <Header />

      <div style={{ height: `${HEADER_HEIGHT}px` }} aria-hidden />

      <div className="flex flex-1">
        {/* SIDEBAR (Desktop) */}
        <aside
          className="hidden lg:flex w-80 flex-shrink-0 transition-all duration-300 h-[calc(100vh-5rem)] bg-transparent mt-4"
          aria-hidden={false}
        >
          <div className="flex flex-col justify-between w-full">
            <div className="space-y-4">
              {/* Profile card */}
              <ProfileCard
                onNavigate={(route) => navigate(route)}
              />

              {/* Stats / Actions */}
              <div className=" p-4 rounded-2xl shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-slate-700">Profile performance</h4>
                </div>

                <div className="grid grid-cols-1 gap-3">
                    <button
                    onClick={() => navigate("/candidate-dashboard")}
                    className="flex items-center justify-between gap-3 w-full px-3 py-3 rounded-lg border border-slate-100 hover:shadow-sm transition text-left"
                  >
                    <div className="flex items-center gap-3">
                      <LayoutDashboard size={18} className="text-emerald-600" />
                      <div>
                        <div className="text-xs text-slate-400">Dash Board</div>
                       
                      </div>
                    </div>
                   
                  </button>
                  <button
                    onClick={() => navigate("/candidate-dashboard/applied-jobs")}
                    className="flex items-center justify-between gap-3 w-full px-3 py-3 rounded-lg border border-slate-100 hover:shadow-sm transition text-left"
                  >
                    <div className="flex items-center gap-3">
                      <Briefcase size={18} className="text-slate-600" />
                      <div>
                        <div className="text-xs text-slate-400">Applied jobs</div>
                        <div className="text-sm font-semibold text-slate-800">
                          {loading ? "..." : stats.total_applied_jobs ?? 0}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs text-emerald-600 font-semibold">View</div>
                  </button>

                  <button
                    onClick={() => navigate("/candidate-dashboard/wishlist")}
                    className="flex items-center justify-between gap-3 w-full px-3 py-3 rounded-lg border border-slate-100 hover:shadow-sm transition text-left"
                  >
                    <div className="flex items-center gap-3">
                      <Heart size={18} className="text-slate-600" />
                      <div>
                        <div className="text-xs text-slate-400">Saved jobs</div>
                        <div className="text-sm font-semibold text-slate-800">
                          {loading ? "..." : stats.total_wishlist_jobs ?? 0}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs text-emerald-600 font-semibold">View</div>
                  </button>
                </div>
              </div>
            </div>

            {/* bottom small nav/back */}
            <div className="p-4">
              <button
                onClick={() => navigate("/")}
                className="flex items-center gap-3 w-full py-2 px-3 rounded-lg border border-slate-100 bg-white hover:shadow-sm transition text-slate-700 justify-center"
              >
                <ArrowLeft size={16} /> Back to site
              </button>

              <p className="text-xs text-center text-slate-400 mt-3">© 2025 RigWorldJobs</p>
            </div>
          </div>
        </aside>

        {/* Mobile Drawer */}
        <div
          className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
            drawerOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {/* overlay */}
          <div
            onClick={() => setDrawerOpen(false)}
            className={`absolute inset-0 bg-white/100 transition-opacity duration-300 ${
              drawerOpen ? "opacity-100" : "opacity-0"
            }`}
          />

          <aside
            className={`absolute left-0 top-0 bottom-0 w-80  shadow-xl transform transition-transform duration-300 ${
              drawerOpen ? "translate-x-0" : "-translate-x-full"
            } flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <div className="text-lg font-bold text-emerald-600">RigWorldJobs</div>
                <button aria-label="Close menu" onClick={() => setDrawerOpen(false)} className="p-2 rounded-md hover:bg-slate-100 transition">
                  <XIcon size={22} />
                </button>
              </div>

              <div className="px-4 py-4">
                <ProfileCard compact onNavigate={(r) => { setDrawerOpen(false); navigate(r); }} />
              </div>

              <nav className="flex flex-col px-4 space-y-2">
                 <button
                  onClick={() => { setDrawerOpen(false); navigate("/candidate-dashboard"); }}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-700 hover:bg-slate-100"
                >
                  <LayoutDashboard size={18} /> <span>Dash Board</span>
                </button>

                
                <button
                  onClick={() => { setDrawerOpen(false); navigate("/candidate-dashboard/applied-jobs"); }}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-700 hover:bg-slate-100"
                >
                  <Briefcase size={18} /> <span>Applied Jobs</span>
                </button>

                <button
                  onClick={() => { setDrawerOpen(false); navigate("/candidate-dashboard/wishlist"); }}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-700 hover:bg-slate-100"
                >
                  <Heart size={18} /> <span>Saved Jobs</span>
                </button>

              
              </nav>
            </div>

            <div className="p-6 border-t border-slate-100">
              <button
                onClick={() => { setDrawerOpen(false); navigate("/"); }}
                className="flex items-center justify-center gap-2 w-full py-3 border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 font-semibold transition-all"
              >
                <ArrowLeft size={16} /> Back to Site
              </button>
              <p className="text-xs text-center mt-3 text-slate-400">© 2025 RigWorldJobs</p>
            </div>
          </aside>
        </div>

        {/* Main */}
        <main className="flex-1 p-4 lg:p-10 overflow-y-auto transition-all duration-300 relative bg-white">
          {/* mobile menu toggle */}
          <button
            className="lg:hidden absolute py-2 top-7 left-2 z-40 p-2 bg-emerald-500 text-white rounded-md shadow-lg hover:bg-emerald-600 transition"
            onClick={() => setDrawerOpen(!drawerOpen)}
          >
            {drawerOpen ? <XIcon size={24} /> : <Menu size={24} />}
          </button>

          <div className="bg-gray-50 p-4 lg:p-8 rounded-3xl min-h-[80vh]">
            <div >
              <Routes>
                <Route index element={<DashboardHome />} />
                <Route path="profile" element={<Profile />} />
                <Route path="applied-jobs" element={<AppliedJobs />} />
                <Route path="wishlist" element={<Wishlist />} />
              </Routes>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
