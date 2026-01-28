import React from "react";
import PropTypes from "prop-types";
import SelectLocation from "../dropdown";
import Dropdown from "react-dropdown";
Form3.propTypes = {};

function Form3(props) {
  return (
    <section className="form-sticky stc2">
      <div className="tf-container">
        <div className="candidate-form job-search-form inner-form-map style2">
          <form>
            <div className="row-group-search">
              <div className="form-group">
                <input
                  type="text"
                  className="input-filter-search"
                  placeholder="Keywords"
                />
                <span className="icon-search search-job icon"></span>
              </div>
              <div className="form-group location">
                <span className="icon-map-pin icon"></span>
                <SelectLocation />
              </div>
              {/* <div className="form-group st">
                <Dropdown
                  options={select1}
                  className="react-dropdown select"
                  value={select1[0]}
                />
              </div> */}
              {/* <div className="form-group st">
                <Dropdown
                  options={select2}
                  className="react-dropdown select"
                  value={select2[0]}
                />
              </div>
              <div className="form-group st">
                <Dropdown
                  options={select3}
                  className="react-dropdown select"
                  value={select3[0]}
                />
              </div> */}
              {/* <div className="form-group st">
                <Dropdown
                  options={select4}
                  className="react-dropdown select"
                  value={select4[0]}
                />
              </div> */}
              <div className="form-group-btn">
                <button className="btn btn-find">Find Candidates</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Form3;
