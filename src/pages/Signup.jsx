// Signup.js
"use client";

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaEye,
  FaEyeSlash,
  FaCamera,
} from "react-icons/fa";
import { AuthAPI } from "../api/AuthAPI";
import Header4 from "../components/header/Header4";
import Footer from "../components/footer";

const StepIndicator = ({ step, setStep }) => {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium ${
              step === 1
                ? "bg-indigo-600 text-white"
                : "bg-white text-slate-700 border"
            } shadow-sm`}
          >
            1
          </div>
          <div>
            <div
              className={`text-xs ${
                step === 1 ? "text-indigo-700 font-semibold" : "text-slate-500"
              }`}
            >
              Basic details
            </div>
          </div>
        </div>

        <div className="flex-1 h-0.5 mx-4 bg-slate-200 relative">
          <div
            className={`absolute left-0 top-0 h-0.5 bg-indigo-500 transition-all`}
            style={{ width: step === 1 ? "50%" : "100%" }}
          />
        </div>

        <div className="flex items-center gap-4">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium ${
              step === 2
                ? "bg-indigo-600 text-white"
                : "bg-white text-slate-700 border"
            } shadow-sm`}
          >
            2
          </div>
          <div>
            <div
              className={`text-xs ${
                step === 2 ? "text-indigo-700 font-semibold" : "text-slate-500"
              }`}
            >
              Company details
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    company_name: "",
    company_website: "",
    industry: "",
    company_size: "",
    headquarters: "",
    founded_year: "",
    about: "",
    gst_number: "",
    register_number: "",
    location: "",
    video: "",
    image: "", // will hold File
    designation: "",
    socialLinks: {},
  });

  const [designations, setDesignations] = useState([]);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activePlatform, setActivePlatform] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const platforms = [
    { name: "instagram", icon: <FaInstagram size={18} color="#E1306C" /> },
    { name: "facebook", icon: <FaFacebook size={18} color="#1877F2" /> },
    { name: "twitter", icon: <FaTwitter size={18} color="#1DA1F2" /> },
    { name: "linkedin", icon: <FaLinkedin size={18} color="#0077B5" /> },
  ];

  // -----------------------------------
  // HANDLE CHANGE WITH PHONE VALIDATION
  // -----------------------------------
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    // File upload handling
    if (type === "file") {
      const file = files?.[0] || null;
      setFormData((prev) => ({ ...prev, [name]: file }));

      if (name === "image" && file) {
        try {
          if (imagePreview && imagePreview.startsWith("blob:")) {
            URL.revokeObjectURL(imagePreview);
          }
        } catch {}
        setImagePreview(URL.createObjectURL(file));
      }
      setErrors((prev) => ({ ...prev, [name]: null }));
      return;
    }

    // PHONE VALIDATION — digits only, max 10
    if (name === "phone") {
      const digits = value.replace(/\D/g, "");
      if (digits.length <= 10) {
        setFormData((prev) => ({ ...prev, phone: digits }));
      }
      setErrors((prev) => ({ ...prev, phone: null }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: null }));
  };

  // -----------------------------------
  // SOCIAL LINKS
  // -----------------------------------
  const handleIconClick = (platform) => {
    setActivePlatform((prev) => (prev === platform ? null : platform));
  };

  const handleSocialLinkChange = (e) => {
    const { value } = e.target;
    if (!activePlatform) return;

    setFormData((prev) => ({
      ...prev,
      socialLinks: { ...(prev.socialLinks || {}), [activePlatform]: value },
    }));
    setErrors((prev) => ({ ...prev, socialLinks: null }));
  };

  // -----------------------------------
  // VALIDATIONS
  // -----------------------------------
  // Password rule: first letter uppercase, at least 1 number, at least 1 special character
  const passwordPattern = /^[A-Z](?=.*[0-9])(?=.*[!@#$%^&*]).{5,}$/;

  // Step 1 validation: all step1 fields required
  const validateStep1 = () => {
    const e = {};

    if (!formData.name || !String(formData.name).trim()) e.name = "Full name is required";
    if (!formData.email || !String(formData.email).trim()) e.email = "Email is required";

    // phone: must be digits and exactly 10
    const phoneDigits = String(formData.phone || "").replace(/\D/g, "");
    if (!phoneDigits) {
      e.phone = "Phone is required";
    } else if (phoneDigits.length !== 10) {
      e.phone = "Phone must be exactly 10 digits";
    }

    if (!formData.password || !String(formData.password).trim()) {
      e.password = "Password is required";
    } else if (!passwordPattern.test(String(formData.password))) {
      e.password = "Password must start with a capital letter, include a number, and one special character.";
    }

    // about required
    if (!formData.about || !String(formData.about).trim()) e.about = "About is required";

    // image must be a File
    if (!(formData.image instanceof File)) e.image = "Company image is required";

    // socialLinks: require at least one non-empty value
    const links = formData.socialLinks || {};
    const anyLink = Object.values(links).some((v) => String(v || "").trim());
    if (!anyLink) e.socialLinks = "At least one social link is required";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // Step 2 validation: all step2 fields required
  const validateAll = () => {
    const e = {};

    if (!formData.company_name || !String(formData.company_name).trim()) e.company_name = "Company name is required";
    if (!formData.company_website || !String(formData.company_website).trim()) e.company_website = "Company website is required";
    if (!formData.industry || !String(formData.industry).trim()) e.industry = "Industry is required";
    if (!formData.company_size || !String(formData.company_size).trim()) e.company_size = "Company size is required";
    if (!formData.headquarters || !String(formData.headquarters).trim()) e.headquarters = "Headquarters is required";
    if (!formData.founded_year || !String(formData.founded_year).trim()) e.founded_year = "Founded year is required";
    if (!formData.location || !String(formData.location).trim()) e.location = "Location is required";
    if (!formData.designation || !String(formData.designation).trim()) e.designation = "Designation is required";
    if (!formData.video || !String(formData.video).trim()) e.video = "Company video is required";
    if (!formData.register_number || !String(formData.register_number).trim()) e.register_number = "Register number is required";
    if (!formData.gst_number || !String(formData.gst_number).trim()) e.gst_number = "GST number is required";

    setErrors((prev) => ({ ...prev, ...e }));
    return Object.keys(e).length === 0;
  };

  // -----------------------------------
  // HANDLE NEXT / BACK
  // -----------------------------------
  const handleNext = (e) => {
    e.preventDefault();
    if (!validateStep1()) return;
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = (e) => {
    e?.preventDefault();
    setStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // -----------------------------------
  // HANDLE SUBMIT
  // -----------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    // ensure step1 valid
    if (!validateStep1()) {
      setStep(1);
      return;
    }

    // ensure step2 valid (all fields required)
    const ok2 = validateAll();
    if (!ok2) {
      setStep(2);
      return;
    }

    setLoading(true);

    try {
      const payload = new FormData();

      const fields = [
        "name",
        "email",
        "phone",
        "password",
        "company_name",
        "company_website",
        "industry",
        "company_size",
        "headquarters",
        "founded_year",
        "about",
        "gst_number",
        "register_number",
        "location",
        "designation",
        "video",
      ];

      fields.forEach((key) => {
        const val = formData[key];
        if (val !== undefined && val !== null) payload.append(key, val);
      });

      // social profiles required — include what user supplied
      payload.append("social_profiles", JSON.stringify(formData.socialLinks || {}));

      // image must be file
      if (formData.image instanceof File) {
        payload.append("image", formData.image);
      }

      await AuthAPI.registeremployer(payload);
      navigate("/");
    } catch (err) {
      console.error("Signup Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------------
  // FETCH DESIGNATIONS
  // -----------------------------------
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await AuthAPI.desi();
        setDesignations(res?.data?.data || []);
      } catch (err) {
        console.error("Error loading designations:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <Header4 />

      <div className="max-h-full flex items-center justify-center p-6 pt-5 bg-gradient-to-br from-slate-50 via-white to-slate-50 mt-5">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-4xl bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden"
        >
          {/* Header */}
          <div className="px-6 py-5 bg-gradient-to-r from-indigo-50 via-blue-50 to-purple-50 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-white p-2 shadow-sm">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15 8H21L16 12L18 20L12 15L6 20L8 12L3 8H9L12 2Z" fill="#6366F1" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-lg md:text-xl font-semibold text-slate-800">Company Signup</h1>
                  <p className="text-sm text-slate-500">Create an employer account — start with basic details</p>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <StepIndicator step={step} setStep={setStep} />
            </div>
          </div>

          <div className="p-6">
            {/* STEP 1 */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-600 mb-2">Full Name</label>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Name as per PAN"
                      required
                      className={`w-full border rounded-lg px-3 py-2 ${errors.name ? "border-red-400" : ""}`}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs text-slate-600 mb-2">Official Email ID</label>
                    <input
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      type="email"
                      placeholder="Enter email"
                      required
                      className={`w-full border rounded-lg px-3 py-2 ${errors.email ? "border-red-400" : ""}`}
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs text-slate-600 mb-2">Phone</label>
                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone (10 digits)"
                      required
                      className={`w-full border rounded-lg px-3 py-2 ${errors.phone ? "border-red-400" : ""}`}
                    />
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                  </div>

                  <div className="relative">
                    <label className="block text-xs text-slate-600 mb-2">Create Password</label>
                    <input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter new password"
                      required
                      className={`w-full border rounded-lg px-3 py-2 ${errors.password ? "border-red-400" : ""}`}
                    />
                    <button type="button" onClick={() => setShowPassword((p) => !p)} className="absolute right-3 top-8 text-slate-500">
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                    {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
                  </div>
                </div>

                {/* Social links */}
                <div className="grid gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-slate-700">Social Links</h3>
                    <div className="flex gap-2 mt-3">
                      {platforms.map((p) => (
                        <button
                          key={p.name}
                          type="button"
                          onClick={() => handleIconClick(p.name)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-md border ${activePlatform === p.name ? "bg-indigo-50 border-indigo-300" : ""}`}
                        >
                          {p.icon}
                          <span className="hidden sm:inline text-sm capitalize">{p.name}</span>
                        </button>
                      ))}
                    </div>

                    {activePlatform && (
                      <input
                        type="url"
                        placeholder={`Enter ${activePlatform} URL`}
                        value={formData.socialLinks?.[activePlatform] || ""}
                        onChange={handleSocialLinkChange}
                        className={`w-full border rounded-lg px-3 py-2 mt-3 ${errors.socialLinks ? "border-red-400" : ""}`}
                      />
                    )}
                    {errors.socialLinks && <p className="text-xs text-red-500 mt-1">{errors.socialLinks}</p>}
                  </div>

                  <div>
                    <label className="text-sm text-slate-700 mb-2 block">About</label>
                    <textarea
                      name="about"
                      value={formData.about}
                      onChange={handleChange}
                      rows={3}
                      required
                      className={`w-full border rounded-lg px-3 py-2 ${errors.about ? "border-red-400" : ""}`}
                    />
                    {errors.about && <p className="text-xs text-red-500 mt-1">{errors.about}</p>}
                  </div>

                  <div>
                    <label className="block text-sm text-slate-700 mb-2">Upload Company Image</label>

                    <div className="flex items-center gap-4">
                      <label className={`flex items-center gap-2 cursor-pointer rounded-lg border px-3 py-2 ${errors.image ? "border-red-400" : ""}`}>
                        <FaCamera />
                        <span>Select image</span>
                        <input type="file" accept="image/*" name="image" onChange={handleChange} className="hidden" />
                      </label>

                      {imagePreview ? (
                        <img src={imagePreview} alt="preview" className="h-16 w-16 rounded-md border" />
                      ) : (
                        <div className="h-16 w-16 border flex items-center justify-center">Preview</div>
                      )}
                    </div>
                    {errors.image && <p className="text-xs text-red-500 mt-1">{errors.image}</p>}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button onClick={handleNext} className="py-2 px-6 bg-indigo-600 text-white rounded-lg">Next</button>
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-600 mb-2">Company Name</label>
                    <input
                      name="company_name"
                      value={formData.company_name}
                      onChange={handleChange}
                      placeholder="Company Name"
                      required
                      className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-200 ${errors.company_name ? "border-red-400" : ""}`}
                    />
                    {errors.company_name && <p className="text-xs mt-1 text-red-500">{errors.company_name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs text-slate-600 mb-2">Company Website</label>
                    <input
                      name="company_website"
                      value={formData.company_website}
                      onChange={handleChange}
                      placeholder="Company Website"
                      required
                      className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-200 ${errors.company_website ? "border-red-400" : ""}`}
                    />
                    {errors.company_website && <p className="text-xs mt-1 text-red-500">{errors.company_website}</p>}
                  </div>

                  <div>
                    <label className="block text-xs text-slate-600 mb-2">Industry</label>
                    <input
                      name="industry"
                      value={formData.industry}
                      onChange={handleChange}
                      placeholder="Industry"
                      required
                      className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-200 ${errors.industry ? "border-red-400" : ""}`}
                    />
                    {errors.industry && <p className="text-xs mt-1 text-red-500">{errors.industry}</p>}
                  </div>

                  <div>
                    <label className="block text-xs text-slate-600 mb-2">Company Size</label>
                    <input
                      name="company_size"
                      value={formData.company_size}
                      onChange={handleChange}
                      placeholder="Company Size"
                      required
                      className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-200 ${errors.company_size ? "border-red-400" : ""}`}
                    />
                    {errors.company_size && <p className="text-xs mt-1 text-red-500">{errors.company_size}</p>}
                  </div>

                  <div>
                    <label className="block text-xs text-slate-600 mb-2">Headquarters</label>
                    <input
                      name="headquarters"
                      value={formData.headquarters}
                      onChange={handleChange}
                      placeholder="Headquarters"
                      required
                      className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-200 ${errors.headquarters ? "border-red-400" : ""}`}
                    />
                    {errors.headquarters && <p className="text-xs mt-1 text-red-500">{errors.headquarters}</p>}
                  </div>

                  <div>
                    <label className="block text-xs text-slate-600 mb-2">Founded Year</label>
                    <input
                      name="founded_year"
                      value={formData.founded_year}
                      onChange={handleChange}
                      placeholder="Founded Year"
                      required
                      className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-200 ${errors.founded_year ? "border-red-400" : ""}`}
                    />
                    {errors.founded_year && <p className="text-xs mt-1 text-red-500">{errors.founded_year}</p>}
                  </div>

                  <div>
                    <label className="block text-xs text-slate-600 mb-2">Location</label>
                    <input
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Location"
                      required
                      className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-200 ${errors.location ? "border-red-400" : ""}`}
                    />
                    {errors.location && <p className="text-xs mt-1 text-red-500">{errors.location}</p>}
                  </div>

                  <div>
                    <label className="block text-xs text-slate-600 mb-2">Designation</label>
                    <select
                      name="designation"
                      value={formData.designation}
                      onChange={handleChange}
                      required
                      className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-200 bg-white ${errors.designation ? "border-red-400" : ""}`}
                    >
                      <option value="">Select Designation</option>
                      {designations.length > 0 ? (
                        designations.map((d, i) => (
                          <option key={i} value={d.designation || d.name || d}>
                            {d.designation || d.name || d}
                          </option>
                        ))
                      ) : (
                        <option disabled>Loading...</option>
                      )}
                    </select>
                    {errors.designation && <p className="text-red-500 text-xs">{errors.designation}</p>}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs text-slate-600 mb-2">Company Video (YouTube URL)</label>
                    <input
                      name="video"
                      value={formData.video}
                      onChange={handleChange}
                      placeholder="Company Video (YouTube URL)"
                      required
                      className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-200 ${errors.video ? "border-red-400" : ""}`}
                    />
                    {errors.video && <p className="text-xs mt-1 text-red-500">{errors.video}</p>}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-slate-700">Registration & GST</h3>
                  <p className="text-xs text-slate-400 mb-2">Provide registration and GST details (if any)</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      name="register_number"
                      value={formData.register_number}
                      onChange={handleChange}
                      placeholder="Register Number"
                      required
                      className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-200 ${errors.register_number ? "border-red-400" : ""}`}
                    />
                    <input
                      name="gst_number"
                      value={formData.gst_number}
                      onChange={handleChange}
                      placeholder="GST Number"
                      required
                      className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-200 ${errors.gst_number ? "border-red-400" : ""}`}
                    />
                  </div>
                  {errors.register_number && <p className="text-xs mt-1 text-red-500">{errors.register_number}</p>}
                  {errors.gst_number && <p className="text-xs mt-1 text-red-500">{errors.gst_number}</p>}
                </div>

                <div className="flex items-center gap-3 mt-4">
                  <button onClick={handleBack} type="button" className="py-2 px-5 border rounded-lg bg-white hover:bg-slate-50 transition">Back</button>

                  <button type="submit" disabled={loading} className="ml-auto py-2 px-5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                    {loading ? "Creating..." : "Create Account"}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="px-6 py-4 border-t border-gray-100 text-center text-xs text-slate-400">
            By creating an account you agree to our Terms & Privacy Policy.
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default Signup;
