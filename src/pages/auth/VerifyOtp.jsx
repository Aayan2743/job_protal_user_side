
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthAPI } from "../../api/AuthAPI";
import Header from "../../components/header/Header4"; 

const VerifyOtp = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState(location.state?.email || "");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !otp) return setError("Please enter email and OTP.");

    try {
      setLoading(true);

      const response = await AuthAPI.verityotp({ email, otp });

      const resetToken = response?.data?.reset_token;

      if (!resetToken) {
        return setError("Something went wrong, no reset token received.");
      }

      localStorage.setItem("resetToken", resetToken);
      localStorage.setItem("resetEmail", email);

      navigate("/reset-password", { replace: true });

    } catch (err) {
      setError(err?.response?.data?.message || "Invalid OTP. Try again.");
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
    
    <section className="account-section min-h-screen flex items-center justify-center px-6">
      <div className="relative z-10 bg-white/95 backdrop-blur-xl shadow-xl rounded-xl p-8 w-full max-w-md">
        <div className="wd-form-login">
          <h4>Verify OTP</h4>
          <form onSubmit={handleSubmit}>
            <div className="ip">
              <label>Email address<span>*</span></label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="ip">
              <label>OTP<span>*</span></label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
              />
            </div>

            {error && <p className="text-red-500">{error}</p>}

            <button
              type="submit"
              className="w-full mt-4 py-2 bg-brand-blue-900 text-white rounded-lg"
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </form>
        </div>
      </div>
    </section>
    </div>
    </div>
  );
};

export default VerifyOtp;
