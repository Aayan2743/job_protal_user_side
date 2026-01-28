import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import img from "../../assets/images/review/google.png";
import logo from "../../assets/images/logo.png";
import { AuthAPI } from "../../api/AuthAPI";
import { setToken } from "../../utils/auth";

export default function SignIn() {
  const [showPass, setShowPass] = useState(false);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!identifier || !password) {
      setError("Please enter email and password.");
      return;
    }

    try {
      const res = await AuthAPI.login({
        email: identifier,
        password,
      });

      const token = res.data.token || res.data.jwt || res.data.accessToken;
      if (!token) throw new Error("No token found in response");

      setToken(token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f0f6ff] to-[#f7fbf9] p-6">
      <div className="max-w-md w-full">
        <div className="bg-white/80 backdrop-blur-sm shadow-2xl rounded-2xl overflow-hidden border border-gray-100">
          <div className="p-8 sm:p-10">
            <div className="flex items-center gap-3 mb-6">
             
             <div id="logo" className="logo mb-4 mt-4">
                 <Link to="/">
                   <img className="site-logo w-20" src={logo} alt="Logo" />
                 </Link>
               </div>
             
                           <div>
                <h2 className="text-2xl font-semibold">Welcome back</h2>
                <p className="text-sm text-gray-500">Sign in to continue to your account</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">Username or email address <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Name or email"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-teal"
              />

              <div>
                <label className="block text-sm font-medium text-gray-700">Password <span className="text-red-500">*</span></label>
                <div className="relative mt-2">
                  <input
                    type={showPass ? "text" : "password"}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-brand-teal"
                    placeholder="Password"
                    id="password-input"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    aria-describedby="toggle-password"
                  />

                  {/* Clean inline eye icon without box */}
                  <button
                    type="button"
                    id="toggle-password"
                    aria-label={showPass ? "Hide password" : "Show password"}
                    onClick={() => setShowPass((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-brand-teal focus:outline-none"
                  >
                    {showPass ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a9.956 9.956 0 012.223-3.376M6.18 6.18A9.953 9.953 0 0112 5c4.477 0 8.268 2.943 9.542 7a9.997 9.997 0 01-4.118 5.48M3 3l18 18" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="remember" className="h-4 w-4 rounded border-gray-300 text-brand-teal focus:ring-brand-teal" />
                  <label htmlFor="remember" className="text-sm text-gray-600">Remember me</label>
                </div>
                <Link to="/forgot-password" className="text-sm text-brand-teal hover:underline">Forgot password?</Link>
              </div>

              {error && <div className="text-red-500 text-sm">{error}</div>}

              <button type="submit" className="w-full mt-2 py-3 rounded-xl bg-brand-teal text-white font-medium hover:opacity-95 transition">Login</button>

              <div className="mt-4 text-center text-sm text-gray-600">
                Not registered yet? <Link to="/createaccount" className="text-brand-teal font-medium hover:underline">Sign Up</Link>
              </div>
            </form>
          </div>

          <div className="px-8 py-4 bg-gradient-to-r from-white/60 to-white/30 border-t border-gray-100 text-center text-xs text-gray-500">
            By continuing you agree to our <Link to="#" className="underline">Terms</Link> and <Link to="#" className="underline">Privacy</Link>.
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-gray-400">Secure sign-in with modern UI • Built with Tailwind</p>
      </div>
    </div>
  );
}
