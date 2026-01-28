import React, { useState } from "react";
import SelectLocation from "../dropdown";
import HomeImg from "../../assets/images/Home-img.jpg";
import { useNavigate } from "react-router-dom";

function Banner08() {
  const navigate = useNavigate();

  const [searchText, setSearchText] = useState("");
  const [countryId, setCountryId] = useState("");
  const [experience, setExperience] = useState(""); // Experience state

  const buildQueryString = (obj) =>
    Object.entries(obj)
      .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "")
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join("&");

  const handleSubmit = (e) => {
    e && e.preventDefault();
    const q = {
      search: searchText || undefined,
      country_id: countryId || undefined,
      experience: experience || undefined,
    };

    const qs = buildQueryString(q);
    navigate(`/joblist_v1${qs ? `?${qs}` : ""}`);
  };

  const handleSelectLocation = (v) => {
    const id = v && (v.id || v.value || v);
    setCountryId(id);
  };

  return (
    <section
      className="tf-slider sl6 parallax"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(26, 26, 32, 0.7) 0%, rgba(10, 10, 30, 0.3) 100%), url(${HomeImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      <div className="tf-container">
        <div className="row">
          <div className="col-lg-12">
            <div className="content wow fadeInUp">
              <div className="heading text-center">
                <h2 className="text-white">Find Jobs for you</h2>
                <p className="text-white">
                  Resume-Library is a true performance-based job board. Enjoy
                  custom hiring products and access to up to 10,000 new resume
                  registrations daily, with no subscriptions or user licences.
                </p>
              </div>

              {/* 🔹 Form Section */}
              <div className="form-sl flex justify-center text-black">
                <form onSubmit={handleSubmit}>
                  <div className="row-group-search home1 st flex flex-wrap items-center justify-center gap-2 w-full max-w-4xl bg-white rounded-md p-3 shadow-md  text-black">
                    
                    {/* 🔸 Job Title Field */}
                    <div className="form-group-1 flex items-center gap-2 flex-1 min-w-[440px] tex-black">
                      <input
                        type="text"
                        className="input-filter-search w-full px-3 py-2 text-black placeholder-black rounded-md border border-black focus:outline-none focus:ring-2 focus:ring-black text-black"
                        placeholder="Job title, key words or company"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                      />
                    </div>

                    {/* 🔸 Location Dropdown */}
                    {/* <div className="form-group-2 flex items-center gap-2 flex-1 min-w-[200px] text-black">
                      <span className="icon-map-pin text-black"></span>
                      <div className="w-full text-black">
                        <SelectLocation
                          onChange={handleSelectLocation}
                          value={countryId}
                        />
                      </div>
                    </div> */}

                    {/* 🔸 Experience Dropdown */}
                    {/* <div className="form-group-3 flex items-center gap-2 flex-1 min-w-[160px] text-black">
                      <span className="icon-briefcase text-black"></span>
                      <select
                        className="input-filter-search w-full px-3 py-2 text-black bg-white border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                      >
                        <option value="">Experience</option>
                        <option value="fresher">0 year</option>
                        <option value="1">1 Year</option>
                        <option value="2">2 Years</option>
                        <option value="3">3 Years</option>
                        <option value="4">4 Years</option>
                        <option value="5">5 Years</option>
                        <option value="6">6+ Years</option>
                      </select>
                    </div> */}

                    {/* 🔸 Submit Button */}
                    <div className="form-group-4 flex justify-center">
                      <button
                        type="submit"
                        className="btn btn-find bg-black text-white font-semibold px-6 py-2 rounded-md hover:bg-gray-900 transition"
                      >
                        Find Jobs
                      </button>
                    </div>
                  </div>
                </form>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner08;
