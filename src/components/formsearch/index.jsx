import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import SelectLocation from "../dropdown";

FormSearch.propTypes = {
  onSearch: PropTypes.func,
  initialSearchText: PropTypes.string,
  initialCategoryId: PropTypes.string,
  initialJobType: PropTypes.string,
  initialWorkType: PropTypes.string,
  initialLevel: PropTypes.string,
  initialSalaryPeriod: PropTypes.string,
  initialCountryId: PropTypes.string,
  initialExperience: PropTypes.string,
};

FormSearch.defaultProps = {
  onSearch: () => {},
  initialSearchText: "",
  initialCategoryId: "",
  initialJobType: "",
  initialWorkType: "",
  initialLevel: "",
  initialSalaryPeriod: "",
  initialCountryId: "",
  initialExperience: "",
};

function FormSearch({
  onSearch = () => {},
  initialSearchText = "",
  initialCategoryId = "",
  initialJobType = "",
  initialWorkType = "",
  initialLevel = "",
  initialSalaryPeriod = "",
  initialCountryId = "",
  initialExperience = "",
}) {
  const [isOpen, setIsOpen] = useState(false);

  const [searchText, setSearchText] = useState(initialSearchText);
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [jobType, setJobType] = useState(initialJobType);
  const [workType, setWorkType] = useState(initialWorkType);
  const [level, setLevel] = useState(initialLevel);
  const [salaryPeriod, setSalaryPeriod] = useState(initialSalaryPeriod);
  const [countryId, setCountryId] = useState(initialCountryId);
  const [experience, setExperience] = useState(initialExperience); // ✅ NEW

  const clearFilters = () => {
    setSearchText("");
    setCategoryId("");
    setJobType("");
    setWorkType("");
    setLevel("");
    setSalaryPeriod("");
    setCountryId("");
    setExperience(""); // ✅ RESET EXPERIENCE
    setIsOpen(false);

    const query = {
      search: "",
      category_id: "",
      job_type: "",
      work_type: "",
      level: "",
      salary_period: "",
      country_id: "",
      experience: "", // ✅ CLEAR EXPERIENCE
    };
    onSearch(query);
  };

  useEffect(() => setSearchText(initialSearchText || ""), [initialSearchText]);
  useEffect(() => setCategoryId(initialCategoryId || ""), [initialCategoryId]);
  useEffect(() => setJobType(initialJobType || ""), [initialJobType]);
  useEffect(() => setWorkType(initialWorkType || ""), [initialWorkType]);
  useEffect(() => setLevel(initialLevel || ""), [initialLevel]);
  useEffect(() => setSalaryPeriod(initialSalaryPeriod || ""), [initialSalaryPeriod]);
  useEffect(() => setCountryId(initialCountryId || ""), [initialCountryId]);
  useEffect(() => setExperience(initialExperience || ""), [initialExperience]); // ✅ SYNC EXPERIENCE PROP

  const handleClick = () => setIsOpen((prev) => !prev);

  const toggleSingle = (setter, value) => setter((prev) => (prev === value ? "" : value));

  const handleSubmit = (e) => {
    e && e.preventDefault();
    const query = {
      search: searchText || "",
      category_id: categoryId || "",
      job_type: jobType || "",
      work_type: workType || "",
      level: level || "",
      salary_period: salaryPeriod || "",
      country_id: countryId || "",
      experience: experience || "", // ✅ SEND EXPERIENCE
    };
    onSearch(query);
    setIsOpen(false);
  };

  // SelectLocation onChange handler expects the dropdown to pass either an id or an object
  const handleSelectLocation = (v) => {
    const id = v && (v.id || v.value || v);
    setCountryId(id);
  };

  return (
    <section className="form-sticky stc1">
      <div className="tf-container">
        <div className="job-search-form inner-form-map st1">
          <form onSubmit={handleSubmit}>
            <div className="row-group-search">
              
              {/* Search */}
              <div className="form-group-1">
                <input
                  type="text"
                  className="input-filter-search"
                  placeholder="Job title, keywords or company"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
                <span className="icon-search search-job"></span>
              </div>

              {/* EXPERIENCE */}
              <div className="form-group-1">
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="input-filter-search"
                  style={{ cursor: "pointer" }}
                >
                  <option value="">Select Experience</option>
                  <option value="fresher">0 year</option>
                  <option value="1">1 Year</option>
                  <option value="2">2 Years</option>
                  <option value="3">3 Years</option>
                  <option value="4">4 Years</option>
                  <option value="5">5 Years</option>
                  <option value="6">6+ Years</option>
                </select>
              </div>

              {/* Location */}
              <div className="form-group-2">
                <span className="icon-map-pin"></span>
                <SelectLocation value={countryId} onChange={handleSelectLocation} />
              </div>

              {/* Filter Button + Clear */}
              <div className="form-group-3">
                <div className="form-group-3 flex items-center gap-2">
                  <span className="icon-filter"></span>
                  <button
                    type="button"
                    className={`filter-radio ${isOpen ? "open" : ""}`}
                    onClick={handleClick}
                  >
                    Filter
                  </button>
                </div>

                <div style={{ marginTop: 8 }}>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-sm px-3 p-4 py-2 mr-3 border border-gray-300 rounded-md hover:bg-gray-100 transition"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>

              <div className={`wd-filter-radio ${isOpen ? "modal-menu--open" : ""}`}>
                <div className="content">
                  {/* ================= Work Type ================= */}
                  <div className="fl-cl lc1">
                    <h6>On-site/Remote</h6>
                    <ul>
                      <li>
                        <div className="round">
                          <input
                            type="checkbox"
                            id="checkbox-1"
                            checked={workType === "on-site"}
                            onChange={() => toggleSingle(setWorkType, "on-site")}
                          />
                          <label htmlFor="checkbox-1"></label>
                        </div>
                        <label>On-site</label>
                      </li>
                      <li>
                        <div className="round">
                          <input
                            type="checkbox"
                            id="checkbox-2"
                            checked={workType === "remote"}
                            onChange={() => toggleSingle(setWorkType, "remote")}
                          />
                          <label htmlFor="checkbox-2"></label>
                        </div>
                        <label>Remote</label>
                      </li>
                      <li>
                        <div className="round">
                          <input
                            type="checkbox"
                            id="checkbox-3"
                            checked={workType === "hybrid"}
                            onChange={() => toggleSingle(setWorkType, "hybrid")}
                          />
                          <label htmlFor="checkbox-3"></label>
                        </div>
                        <label>Hybrid</label>
                      </li>
                    </ul>
                  </div>

                  {/* ================= Job Type ================= */}
                  <div className="fl-cl lc2">
                    <h6>Job Types</h6>
                    <ul>
                      <li>
                        <div className="round">
                          <input
                            type="checkbox"
                            id="checkbox-5"
                            checked={jobType === "full-time"}
                            onChange={() => toggleSingle(setJobType, "full-time")}
                          />
                          <label htmlFor="checkbox-5"></label>
                        </div>
                        <label>Full-time</label>
                      </li>
                      <li>
                        <div className="round">
                          <input
                            type="checkbox"
                            id="checkbox-6"
                            checked={jobType === "part-time"}
                            onChange={() => toggleSingle(setJobType, "part-time")}
                          />
                          <label htmlFor="checkbox-6"></label>
                        </div>
                        <label>Part-time</label>
                      </li>
                      <li>
                        <div className="round">
                          <input
                            type="checkbox"
                            id="checkbox-7"
                            checked={jobType === "contract"}
                            onChange={() => toggleSingle(setJobType, "contract")}
                          />
                          <label htmlFor="checkbox-7"></label>
                        </div>
                        <label>Contract</label>
                      </li>
                      <li>
                        <div className="round">
                          <input
                            type="checkbox"
                            id="checkbox-8"
                            checked={jobType === "internship"}
                            onChange={() => toggleSingle(setJobType, "internship")}
                          />
                          <label htmlFor="checkbox-8"></label>
                        </div>
                        <label>Internship</label>
                      </li>
                    </ul>
                  </div>

                  {/* ================= Salary Period ================= */}
                  <div className="fl-cl lc3">
                    <h6>Salary Period</h6>
                    <ul>
                      <li>
                        <div className="round">
                          <input
                            type="checkbox"
                            id="salary-year"
                            checked={salaryPeriod === "year"}
                            onChange={() => toggleSingle(setSalaryPeriod, "year")}
                          />
                          <label htmlFor="salary-year"></label>
                        </div>
                        <label>Per Year</label>
                      </li>
                      <li>
                        <div className="round">
                          <input
                            type="checkbox"
                            id="salary-month"
                            checked={salaryPeriod === "month"}
                            onChange={() => toggleSingle(setSalaryPeriod, "month")}
                          />
                          <label htmlFor="salary-month"></label>
                        </div>
                        <label>Per Month</label>
                      </li>
                      <li>
                        <div className="round">
                          <input
                            type="checkbox"
                            id="salary-week"
                            checked={salaryPeriod === "week"}
                            onChange={() => toggleSingle(setSalaryPeriod, "week")}
                          />
                          <label htmlFor="salary-week"></label>
                        </div>
                        <label>Per Week</label>
                      </li>
                      <li>
                        <div className="round">
                          <input
                            type="checkbox"
                            id="salary-hour"
                            checked={salaryPeriod === "hour"}
                            onChange={() => toggleSingle(setSalaryPeriod, "hour")}
                          />
                          <label htmlFor="salary-hour"></label>
                        </div>
                        <label>Per Hour</label>
                      </li>
                    </ul>
                  </div>

                  {/* ================= Level ================= */}
                  <div className="fl-cl lc6">
                    <h6>Seniority Levels</h6>
                    <ul>
                      {[
                        "intern",
                        "junior",
                        "mid-level",
                        "senior",
                        "lead",
                        "manager",
                        "director",
                        "executive",
                      ].map((lvl) => (
                        <li key={lvl}>
                          <div className="round">
                            <input
                              type="checkbox"
                              id={`level-${lvl}`}
                              checked={level === lvl}
                              onChange={() => toggleSingle(setLevel, lvl)}
                            />
                            <label htmlFor={`level-${lvl}`}></label>
                          </div>
                          <label>{lvl.charAt(0).toUpperCase() + lvl.slice(1)}</label>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="form-group-4 ">
                <button className="btn btn-find" type="submit">
                  Find Jobs
                </button>
              </div>

            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default FormSearch;
