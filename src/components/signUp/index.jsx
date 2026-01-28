import React, { useState, useCallback, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import { Eye, EyeOff, KeyRound } from "lucide-react";
import { AuthAPI } from "../../api/AuthAPI";
import logo from "../../assets/images/logo.png";

export default function SignUp() {
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [workStatus, setWorkStatus] = useState(null);
  const [agreed, setAgreed] = useState(false);
  const [promoOptIn, setPromoOptIn] = useState(false);

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [formValid, setFormValid] = useState(false);

  const navigate = useNavigate();

  // validators
  const isValidEmail = (v) => /^\S+@\S+\.\S+$/.test(v);
  const isValidPhone = (v) => /^\d{10}$/.test(v);
  const isStrongPassword = (v) => /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(v);

  const validateField = useCallback((field, value) => {
    switch (field) {
      case "email":
        if (!value) return "Email is required";
        if (!isValidEmail(value)) return "Enter a valid email address";
        return "";
      case "name":
        if (!value) return "Name is required";
        if (value.trim().length < 2) return "Name must be at least 2 characters";
        return "";
      case "phone":
        if (!value) return "Phone number is required";
        if (!isValidPhone(value)) return "Phone number must be 10 digits";
        return "";
      case "password":
        if (!value) return "Password is required";
        if (!isStrongPassword(value)) return "Password must be at least 8 characters and include letters and numbers";
        return "";
      case "workStatus":
        if (!value) return "Please select your work status";
        return "";
      case "agreed":
        if (!value) return "You must agree to the Terms of Use";
        return "";
      default:
        return "";
    }
  }, []);

  const validateAll = useCallback(() => {
    const newErrors = {};
    ["email", "name", "phone", "password", "workStatus", "agreed"].forEach((f) => {
      const v = { email, name, phone, password, workStatus, agreed }[f];
      const e = validateField(f, v);
      if (e) newErrors[f] = e;
    });
    return newErrors;
  }, [email, name, phone, password, workStatus, agreed, validateField]);

  useEffect(() => {
    const errs = validateAll();
    setFormValid(Object.keys(errs).length === 0);
  }, [email, name, phone, password, workStatus, agreed, validateAll]);

  useEffect(() => {
    // update touched-field errors live
    setErrors((prev) => {
      const updated = { ...prev };
      Object.keys(touched).forEach((f) => {
        const v = { email, name, phone, password, workStatus, agreed }[f];
        const e = validateField(f, v);
        if (e) updated[f] = e;
        else delete updated[f];
      });
      return updated;
    });
  }, [email, name, phone, password, workStatus, agreed, touched, validateField]);

  const handleBlur = (field) => {
    setTouched((t) => ({ ...t, [field]: true }));
    const err = validateField(field, { email, name, phone, password, workStatus, agreed }[field]);
    setErrors((prev) => {
      const copy = { ...prev };
      if (err) copy[field] = err;
      else delete copy[field];
      return copy;
    });
  };

  const toggleWorkStatus = (status) => {
    setWorkStatus((s) => (s === status ? null : status));
    setTouched((t) => ({ ...t, workStatus: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, name: true, phone: true, password: true, workStatus: true, agreed: true });
    const newErrors = validateAll();
    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    setIsLoading(true);
    setApiError("");
    try {
      await AuthAPI.signup({
        email,
        name,
        password,
        phone,
        work_status: workStatus,
        promotions: promoOptIn,
      });
      navigate("/login");
    } catch (err) {
      const msg = err?.response?.data?.message || "Something went wrong. Please try again later.";
      setApiError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-[#f8fbff] to-[#f3f9f7] flex items-center justify-center p-6">
      <div className="w-full max-w-4xl">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-3">
          {/* Decorative left column */}
         <div className="hidden md:flex md:flex-col md:justify-center md:items-start md:px-10 md:py-12 
bg-gradient-to-br from-[#00C7B7]  to-[#00C7B7] text-white">

  <div id="logo" className="logo mb-4">
    <Link to="/">
      <img className="site-logo w-40" src={logo} alt="Logo" />
    </Link>
  </div>

  <h2 className="text-2xl font-semibold">Create your account</h2>
  <p className="mt-3 text-sm text-white/90">Find jobs, save searches and apply faster — all in one place.</p>

  <ul className="mt-6 space-y-2 text-sm opacity-90">
    <li>• Curated job recommendations</li>
    <li>• Fast one-click applications</li>
    <li>• Profile visibility to employers</li>
  </ul>
</div>


          {/* Form column */}
          <div className="col-span-1 md:col-span-2 p-8 sm:p-10">
            <div className="max-w-xl mx-auto">
              <div className="mb-4">
                <h3 className="text-2xl font-semibold">Sign up</h3>
                <p className="text-sm text-gray-500 mt-1">Create a candidate account to apply to jobs</p>
              </div>

              <Tabs>
                <TabList className="hidden" />

                <TabPanel>
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Email <span className="text-red-500">*</span></label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => handleBlur("email")}
                        placeholder="you@example.com"
                        className={`mt-2 block w-full rounded-lg px-4 py-2 border focus:ring-2 focus:outline-none focus:ring-[#7dd3fc] ${
                          errors.email ? "border-red-400" : "border-gray-200"
                        }`}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                      {errors.email && <p id="email-error" className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>

                    {/* Name & Phone in grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Full name <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          onBlur={() => handleBlur("name")}
                          placeholder="Your full name"
                          className={`mt-2 block w-full rounded-lg px-4 py-2 border focus:ring-2 focus:outline-none focus:ring-[#7dd3fc] ${
                            errors.name ? "border-red-400" : "border-gray-200"
                          }`}
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? "name-error" : undefined}
                        />
                        {errors.name && <p id="name-error" className="mt-1 text-xs text-red-600">{errors.name}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700">Phone number <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                          onBlur={() => handleBlur("phone")}
                          placeholder="10-digit phone number"
                          maxLength={10}
                          className={`mt-2 block w-full rounded-lg px-4 py-2 border focus:ring-2 focus:outline-none focus:ring-[#7dd3fc] ${
                            errors.phone ? "border-red-400" : "border-gray-200"
                          }`}
                          aria-invalid={!!errors.phone}
                          aria-describedby={errors.phone ? "phone-error" : undefined}
                        />
                        {errors.phone && <p id="phone-error" className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                      </div>
                    </div>

                    {/* Password with left key and inline eye (no box) */}
                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700">Password <span className="text-red-500">*</span></label>
                      <input
                        type={showPass ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onBlur={() => handleBlur("password")}
                        placeholder="At least 8 characters, letters & numbers"
                        className={`mt-2 block w-full rounded-lg px-10 pr-11 py-2 border focus:ring-2 focus:outline-none focus:ring-[#7dd3fc] ${
                          errors.password ? "border-red-400" : "border-gray-200"
                        }`}
                        aria-invalid={!!errors.password}
                        aria-describedby={errors.password ? "password-error" : "password-help"}
                      />

                      <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                        <KeyRound size={16} />
                      </span>

                      <button
                        type="button"
                        onClick={() => setShowPass((s) => !s)}
                        aria-label={showPass ? "Hide password" : "Show password"}
                        title={showPass ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-600 hover:text-[#0b7285] focus:outline-none focus:ring-2 focus:ring-[#7dd3fc] rounded"
                      >
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>

                      <div id="password-help" className="sr-only">
                        Password must be at least 8 characters and include letters and numbers.
                      </div>
                      {errors.password && <p id="password-error" className="mt-1 text-xs text-red-600">{errors.password}</p>}
                    </div>

                    {/* Work status */}
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">Work status <span className="text-red-500">*</span></p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => toggleWorkStatus("experienced")}
                          className={`text-left p-3 rounded-lg border text-sm ${
                            workStatus === "experienced" ? "border-[#0b7285] bg-[#ecfeff]" : "border-gray-200 bg-white"
                          }`}
                          aria-pressed={workStatus === "experienced"}
                        >
                          <div className="font-medium">Experienced</div>
                          <div className="text-xs text-gray-500">I have prior work experience</div>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleWorkStatus("fresher")}
                          className={`text-left p-3 rounded-lg border text-sm ${
                            workStatus === "fresher" ? "border-[#0b7285] bg-[#ecfeff]" : "border-gray-200 bg-white"
                          }`}
                          aria-pressed={workStatus === "fresher"}
                        >
                          <div className="font-medium">Fresher</div>
                          <div className="text-xs text-gray-500">New to the workforce</div>
                        </button>
                      </div>
                      {touched.workStatus && errors.workStatus && <p className="mt-1 text-xs text-red-600">{errors.workStatus}</p>}
                    </div>

                    {/* Terms checkbox */}
                    <div className="flex items-start gap-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={agreed}
                          onChange={(e) => { setAgreed(e.target.checked); setTouched((t)=>({...t, agreed: true})); }}
                          className="h-4 w-4 rounded border-gray-300"
                        />
                        <span className="text-sm text-gray-700">I agree to the <Link to="/termsofuse" className="text-[#0b7285] underline">Terms of Use</Link></span>
                      </label>
                    </div>
                    {touched.agreed && errors.agreed && <p className="mt-1 text-xs text-red-600">{errors.agreed}</p>}

                    {/* Promotions opt-in below terms */}
                    <div className="flex items-center gap-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={promoOptIn}
                          onChange={(e) => setPromoOptIn(e.target.checked)}
                          className="h-4 w-4 rounded border-gray-300"
                        />
                        <span className="text-sm text-gray-700">Send me important updates and promotions via Email and WhatsApp</span>
                      </label>
                    </div>

                    {/* API error */}
                    {apiError && <p className="text-sm text-red-600">{apiError}</p>}

                    {/* Submit */}
                    <div>
                      <button
                        type="submit"
                        disabled={!formValid || isLoading}
                        className="w-full inline-flex justify-center items-center px-4 py-2 bg-[#00C7B7] text-white rounded-lg font-medium disabled:opacity-60"
                      >
                        {isLoading ? "Registering..." : "Create account"}
                      </button>
                    </div>

                    <div className="text-center text-sm text-gray-600">
                      Already have an account? <Link to="/login" className="text-[#0b7285] underline">Login here</Link>
                    </div>
                  </form>
                </TabPanel>
              </Tabs>
            </div>

            <p className="text-center text-xs text-gray-400 mt-6">By creating an account you agree to our <Link to="#" className="underline">Privacy Policy</Link> and <Link to="#" className="underline">Terms</Link>.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
