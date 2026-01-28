import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import logo from "../../assets/images/logo.png";
import logocopy from "../../assets/images/logocopy.png";
import avt from "../../assets/images/user/avatar/image-01.jpg";
import { Link, NavLink, useNavigate } from "react-router-dom";

Header.propTypes = {
  clname: PropTypes.string,
};

export default function Header({ clname = "" }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [scroll, setScroll] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const [showPages, setShowPages] = useState(false);
  let hideTimeout;

  const handleMouseEnter = () => {
    clearTimeout(hideTimeout);
    setShowPages(true);
  };

  const handleMouseLeave = () => {
    hideTimeout = setTimeout(() => {
      setShowPages(false);
    }, 3000); // stays open for 3 seconds after hover out
  };

  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY > 100);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const getToken = () => {
    const keys = ["authToken", "token", "accessToken", "auth_token"];
    for (const k of keys) {
      const v = localStorage.getItem(k);
      if (v) return v;
    }
    return null;
  };

  const getUser = () => {
    try {
      const raw = localStorage.getItem("user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };

  const isAuthenticated = Boolean(getToken());
  const user = getUser();
  const role = (user?.role || "").toString().toLowerCase();

  const handleLogout = () => {
    ["authToken", "token", "accessToken", "auth_token"].forEach((k) =>
      localStorage.removeItem(k)
    );
    localStorage.removeItem("user");
    navigate("/");
  };

  const getDashboardTarget = () => {
    if (role === "employer" || role === "employee")
      return "https://roles-rigworlds.nearbydoctors.in/employer/dashboard";
    if (role === "admin")
      return "https://roles-rigworlds.nearbydoctors.in/admin/dashboard";
    return "/candidate-dashboard";
  };

  const handleDashboardClick = () => {
    const target = getDashboardTarget();
    if (target.startsWith("http")) window.location.href = target;
    else navigate(target);
  };

  return (
  <header
    className={`fixed top-0 w-full z-50 bg-white transition-all duration-300 ${
      scroll ? "shadow-md" : ""
    } ${clname}`}
  >
    <div className="mx-auto px-3 py-1 flex items-center justify-between">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <img src={logo} alt="Logo" className="h-20 w-auto" />
        <img src={logocopy} alt="Logo Copy" className="h-8 w-auto hidden" />
      </Link>

      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-6 text-black font-medium text-sm">
        <Link to="/" className="hover:text-blue-600 transition">
          Home
        </Link>
        <Link to="/joblist_v1" className="hover:text-blue-600 transition">
          Find Jobs
        </Link>
        {/* <Link to="/employers_v1" className="hover:text-blue-600 transition">
          Employers
        </Link> */}

        <div
          className="relative"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <span className="hover:text-blue-600 transition cursor-pointer">
            Pages ▾
          </span>

          {showPages && (
            <ul className="absolute bg-white shadow-md mt-2 rounded-md w-36 text-xs">
              <li>
                <NavLink
                  to="/aboutus"
                  className="block px-3 py-1.5 hover:bg-gray-100"
                >
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/faqs"
                  className="block px-3 py-1.5 hover:bg-gray-100"
                >
                  FAQs
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/termsofuse"
                  className="block px-3 py-1.5 hover:bg-gray-100"
                >
                  Terms of Use
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contactus"
                  className="block px-3 py-1.5 hover:bg-gray-100"
                >
                  Contact Us
                </NavLink>
              </li>
            </ul>
          )}
        </div>
      </nav>

      {/* Right side */}
      <div className="flex items-center gap-2 sm:gap-3">
        {isAuthenticated && role ? (
          <>
            {/* Candidate Image */}
            <button
              onClick={handleDashboardClick}
              className="flex items-center gap-1 border-none outline-none focus:outline-none"
            >
              <img
                src={user?.profileImage || avt}
                alt="candidate"
                className="h-8 w-8 sm:h-9 sm:w-9 rounded-full border border-gray-300 object-cover"
              />
              <span className="hidden sm:inline text-black text-sm">
                {user?.name || "Dashboard"}
              </span>
            </button>

            {/* LOGOUT BUTTON */}
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-white text-sm font-semibold 
              bg-gradient-to-b from-red-400 to-red-700 
              shadow-[inset_0_-2px_0_rgba(0,0,0,0.3)] 
              hover:from-red-300 hover:to-red-600 
              transition-all duration-300 flex items-center gap-1"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6A2.25 2.25 0 005.25 5.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M18 12H9m9 0l-3 3m3-3l-3-3"
                />
              </svg>
              Logout
            </button>
          </>
        ) : (
          <>
            {/* REGISTER BUTTON */}
            <div className="relative">
              <button
                onClick={() =>
                  setActiveIndex(activeIndex === "register" ? null : "register")
                }
                className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-white text-sm font-semibold 
                bg-gradient-to-b from-blue-400 to-blue-700 
                shadow-[inset_0_-2px_0_rgba(0,0,0,0.3)] 
                hover:from-blue-300 hover:to-blue-600 
                transition-all duration-300 flex items-center gap-1"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Register
              </button>

              {activeIndex === "register" && (
                <ul className="absolute right-0 mt-2 bg-white shadow-lg rounded-md text-xs w-32">
                  <li
                    onClick={() => navigate("/Signup")}
                    className="px-3 py-1.5 hover:bg-gray-100 cursor-pointer"
                  >
                    Employer
                  </li>
                  <li
                    onClick={() => navigate("/createaccount")}
                    className="px-3 py-1.5 hover:bg-gray-100 cursor-pointer"
                  >
                    Candidate
                  </li>
                </ul>
              )}
            </div>

            {/* LOGIN BUTTON */}
            <div className="relative">
              <button
                onClick={() =>
                  setActiveIndex(activeIndex === "login" ? null : "login")
                }
                className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-white text-sm font-semibold 
                bg-gradient-to-b from-green-400 to-green-700 
                shadow-[inset_0_-2px_0_rgba(0,0,0,0.3)] 
                hover:from-green-300 hover:to-green-600 
                transition-all duration-300 flex items-center gap-1"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6A2.25 2.25 0 005.25 5.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m-6-3h9m0 0l-3 3m3-3l-3-3"
                  />
                </svg>
                Login
              </button>

              {activeIndex === "login" && (
                <ul className="absolute right-0 mt-2 bg-white shadow-lg rounded-md text-xs w-32">
                  <li>
                    <Link
                      to="/login"
                      className="block px-3 py-1.5 hover:bg-gray-100"
                    >
                      Candidate
                    </Link>
                  </li>
                  <li>
                    <a
                      href="https://roles-rigworlds.nearbydoctors.in/login"
                      className="block px-3 py-1.5 hover:bg-gray-100"
                    >
                      Employer
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://roles-rigworlds.nearbydoctors.in/login"
                      className="block px-3 py-1.5 hover:bg-gray-100"
                    >
                      Admin
                    </a>
                  </li>
                </ul>
              )}
            </div>
          </>
        )}

        {/* Hamburger for Mobile */}
        <button
          className="md:hidden flex flex-col justify-between w-6 h-4 focus:outline-none"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span
            className={`block h-[2px] bg-black rounded transition-all duration-300 ${
              mobileOpen ? "rotate-45 translate-y-[6px]" : ""
            }`}
          ></span>
          <span
            className={`block h-[2px] bg-black rounded transition-all duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`block h-[2px] bg-black rounded transition-all duration-300 ${
              mobileOpen ? "-rotate-45 -translate-y-[6px]" : ""
            }`}
          ></span>
        </button>
      </div>
    </div>

    {/* Mobile Menu */}
    <div
      className={`md:hidden bg-white transition-all duration-300 overflow-hidden ${
        mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
      }`}
    >
      <nav className="flex flex-col items-center gap-3 py-3 text-black font-medium text-sm">
        <Link to="/" onClick={() => setMobileOpen(false)}>
          Home
        </Link>
        <Link to="/joblist_v1" onClick={() => setMobileOpen(false)}>
          Find Jobs
        </Link>
        {/* <Link to="/employers_v1" onClick={() => setMobileOpen(false)}>
          Employers
        </Link> */}

        <details className="w-full text-center">
          <summary className="text-black font-semibold cursor-pointer">
            Pages
          </summary>
          <div className="flex flex-col gap-1 mt-1 text-xs">
            <NavLink to="/aboutus" onClick={() => setMobileOpen(false)}>
              About Us
            </NavLink>
            <NavLink to="/faqs" onClick={() => setMobileOpen(false)}>
              FAQs
            </NavLink>
            <NavLink to="/termsofuse" onClick={() => setMobileOpen(false)}>
              Terms of Use
            </NavLink>
            <NavLink to="/contactus" onClick={() => setMobileOpen(false)}>
              Contact Us
            </NavLink>
          </div>
        </details>
      </nav>
    </div>
  </header>
);

}