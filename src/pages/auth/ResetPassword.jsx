

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthAPI } from "../../api/AuthAPI";
import Header from "../../components/header/Header4"; 

const ResetPassword = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedEmail = localStorage.getItem("resetEmail"); // <-- get email
    if (storedEmail) {
      setEmail(storedEmail);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!newPassword || !confirm)
      return setError("Password fields are required.");

    if (newPassword !== confirm)
      return setError("Passwords do not match.");

    const resetToken = localStorage.getItem("resetToken");
    if (!resetToken) return setError("Reset token not found. Try again.");

    try {
      setLoading(true);

      await AuthAPI.reset({
        email,            // <-- include email
        reset_token: resetToken,
        new_password: newPassword,
      });

      localStorage.removeItem("resetToken");
      localStorage.removeItem("resetEmail");

      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Reset failed.");
    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen flex flex-col">
      <Header />
    
      <div
        className="flex-1 flex items-center justify-center bg-cover bg-center relative"
        style={{
          backgroundImage:
            `url("https://th.bing.com/th/id/R.6c4f4cd35d37df0b270a7c0994cedea6?rik=Kdt1SnL05Dkrwg&riu=http%3a%2f%2fwww.blakeinternationalrigs.com%2fuploads%2fimages%2fRig+2001.JPG&ehk=BLgLlx6auBcopTmgTwokccnDyuq0Uc2RFvdNNkWxBSM%3d&risl=&pid=ImgRaw&r=0")`,
        }}
      >
        <div className="absolute inset-0 backdrop-blur-sm"></div>
    
    <section className="account-section min-h-screen flex items-center justify-center py-6">
      <div className="relative z-10 bg-white/95 backdrop-blur-xl shadow-xl rounded-xl p-8 w-full max-w-md px-6">
        <div className="wd-form-login">
          <h4>Reset Password</h4>
          <form onSubmit={handleSubmit}>

            {/* Email (Read-only) */}
            <div className="ip">
              <label>Email address <span>*</span></label>
              <input
                type="email"
                value={email}
                readOnly
                className="opacity-60 cursor-not-allowed"
              />
            </div>

            <div className="ip">
              <label>New password<span>*</span></label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>

            <div className="ip">
              <label>Confirm password<span>*</span></label>
              <input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />
            </div>

            {error && <p className="text-red-500">{error}</p>}

            <button
              type="submit"
              className="w-full mt-4 py-2 bg-brand-blue-900 text-white rounded-lg"
              disabled={loading}
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        </div>
      </div>
    </section>
    </div>
    </div>
  );
};

export default ResetPassword;


