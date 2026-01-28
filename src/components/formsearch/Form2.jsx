


// src/components/formsearch/Form2.jsx
import React, { useState } from "react";
import PropTypes from "prop-types";
import SelectLocation from "../dropdown";
import Dropdown from "react-dropdown";
import { AuthAPI } from "../../api/AuthAPI";

Form2.propTypes = {
  onSearch: PropTypes.func, // optional: parent handler to run the search
};

function Form2({ onSearch }) {
  const [searchText, setSearchText] = useState("");
  const [countryId, setCountryId] = useState("");
  const [industry, setIndustry] = useState("");
  const [companySize, setCompanySize] = useState("");

  // example dropdown options (customize or remove)
  const industryOptions = [
    { value: "", label: "All industries" },
    { value: "tech", label: "Tech" },
    { value: "finance", label: "Finance" },
    { value: "health", label: "Healthcare" },
  ];
  const sizeOptions = [
    { value: "", label: "Any size" },
    { value: "1-10", label: "1-10" },
    { value: "11-50", label: "11-50" },
    { value: "51-200", label: "51-200" },
    { value: "201-1000", label: "201-1000" },
    { value: "1000+", label: "1000+" },
  ];

  // remove empty keys
  const buildParams = (obj) =>
    Object.fromEntries(
      Object.entries(obj).filter(([k, v]) => v !== undefined && v !== null && String(v).trim() !== "")
    );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const rawQuery = {
      search: searchText,
      country_id: countryId,
      industry,
      company_size: companySize,
    };
    const params = buildParams(rawQuery);
    console.log("Form2 submit params:", params);

    if (typeof onSearch === "function") {
      onSearch(params);
      return;
    }

    // fallback: call API directly (page-level handler preferred)
    try {
      const resp = await AuthAPI.getallemployee(params);
      console.log("Fallback getallemployee response:", resp?.data);
      // if you want immediate client-side handling here, add it.
    } catch (err) {
      console.error("Error in fallback getallemployee:", err);
    }
  };

  // SelectLocation might return a string id or an object; handle both.
  const handleSelectLocation = (v) => {
    const id = v && (v.id || v.value || v);
    console.log("SelectLocation ->", v, "resolved id ->", id);
    setCountryId(id);
  };

  return (
    <section className="form-sticky stc2">
      <div className="tf-container">
        <div className="job-search-form st1 employers-form">
          <form onSubmit={handleSubmit}>
            <div className="row-group-search inner-form">
              <div className="form-group-1 form-style-1">
                <input
                  type="text"
                  className="input-filter-search"
                  placeholder="key words"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
                <span className="icon-search search-job"></span>
              </div>

              <div className="form-group-2 form-style-1">
                <span className="icon-map-pin"></span>
                <SelectLocation onChange={handleSelectLocation} value={countryId} />
              </div>

              {/* Uncomment these blocks if you want extra visible dropdowns in the UI */}
              {/*
              <div className="form-group-3 form-style-1">
                <Dropdown
                  options={industryOptions}
                  className="react-dropdown select-location"
                  value={industryOptions.find(o => o.value === industry) || industryOptions[0]}
                  onChange={(opt) => setIndustry(opt.value)}
                />
              </div>

              <div className="form-group-4 form-style-1">
                <Dropdown
                  options={sizeOptions}
                  className="react-dropdown select-location"
                  value={sizeOptions.find(o => o.value === companySize) || sizeOptions[0]}
                  onChange={(opt) => setCompanySize(opt.value)}
                />
              </div>
              */}

              <div className="form-group-6 ">
                <button className="btn btn-find" type="submit">
                  Find Employers
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Form2;
