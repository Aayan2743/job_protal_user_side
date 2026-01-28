import React, { useState } from "react";
import PropTypes from "prop-types";
import Button from "../button";
import { Link } from "react-router-dom";

Category.propTypes = {};

function Category(props) {
  const { data } = props;
  const { className } = props;

  const [dataBlock] = useState({
    title: "Browse by category",
    text: "Recruitment Made Easy in 100 seconds",
  });
  return (
    <section className={className}>
      <div className="tf-container">
        <div className="row">
          <div className="col-md-12">
            <div className="tf-title">
              <div className="group-title px-5 ">
                <h1>{dataBlock.title}</h1>
                <p>{dataBlock.text}</p>
              </div>
              <Button title="All Categories" link="/joblist_v1" />
            </div>
          </div>

          <div className="col-md-12">
            <div
              className="group-category-job wow fadeInUp px-5"
              data-wow-delay=".2s"
            >
              {data.map((cat) => (
                      <div key={cat.id} className="job-category-box">
                        <div className="job-category-header">
                          <h1>
                            <Link to="/joblist_v1?category=${cat.name}">{cat.name}</Link>
                          </h1>
                          <p>Jobs Available</p>
                        </div>

                        <Link to={`/joblist_v1?category=${cat.name}`} className="btn-category-job">
                          Explore Jobs <span className="icon-keyboard_arrow_right"></span>
                        </Link>
                      </div>
                    ))}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Category;
