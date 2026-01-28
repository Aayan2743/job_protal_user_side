import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

Footer.propTypes = {};

function Footer(props) {
  return (
    <footer className="footer">
      <div className="top-footer">
        <div className="tf-container">
          <div className="row">
            <div className="col-lg-2 col-md-4">
              <div className="footer-logo">
                <img
                  src={require("../../assets/images/logo.png")}
                  alt="images"
                />
              </div>
            </div>
            <div className="col-lg-10 col-md-8">
              <div className="wd-social d-flex aln-center">
                <span>Follow Us:</span>
                <ul className="list-social d-flex aln-center">
                  <li>
                    <Link to="#">
                      <i className="icon-facebook"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <i className="icon-linkedin2"></i>
                    </Link>
                  </li>
                  {/* <li><Link to="#"><i className="icon-twitter"></i></Link></li>
                            <li><Link to="#"><i className="icon-pinterest"></i></Link></li> */}
                  <li>
                    <Link to="#">
                      <i className="icon-instagram1"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <i className="icon-youtube"></i>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="">
        <div className="tf-container">
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className="footer-cl-1">
                <p>
                  Job Searching Just Got Easy. Use RigWorldJobs to run a hiring
                  site and earn money in the process!
                </p>
                <div className="ft-icon">
                  {" "}
                  <i className="icon-map-pin"></i> 101 E 129th St, East Chicago,
                  IN 46312, US
                </div>
                <form action="#" id="subscribe-form">
                  <input
                    type="email"
                    placeholder="Your email address"
                    required=""
                    id="subscribe-email"
                  />
                  <button
                    className="tf-button"
                    type="submit"
                    id="subscribe-button"
                  >
                    <i className="icon-paper-plane-o"></i>
                  </button>
                </form>
              </div>
            </div>
            <div className="col-lg-2 col-md-6 col-6">
              <div className="footer-cl-2">
                <h6 className="ft-title">Quick Links</h6>
                <ul className="navigation-menu-footer">
                  <li>
                    {" "}
                    <Link to="/Home_v8">Home</Link>{" "}
                  </li>
                  <li>
                    {" "}
                    <Link to="/joblist_v1">Find Job</Link>{" "}
                  </li>
                  <Link to="/employers_v1">Employers</Link>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-md-4 col-6">
              <div className="footer-cl-3">
                <h6 className="ft-title">For Candidates</h6>
                <ul className="navigation-menu-footer">
                  <li>
                    {" "}
                    <Link to="/aboutus">About Us</Link>{" "}
                  </li>
                  <li>
                    {" "}
                    <Link to="/faqs">FAQS</Link>{" "}
                  </li>
                  <li>
                    {" "}
                    <Link to="/termsofuse">Terms Of Use</Link>{" "}
                  </li>
                  <li>
                    {" "}
                    <Link to="/contactus">Contact us </Link>{" "}
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-md-4 col-6">
              <div className="footer-cl-4">
                <h6 className="ft-title">Follow Us</h6>
                <ul className="navigation-menu-footer">
                  <Link to="/applicant-terms" className="hover:text-blue-600">
                    Applicant Terms & Conditions
                  </Link>
                  <li>
                    {" "}
                    <Link to="/privacy-policy" className="hover:text-blue-600">
                      Privacy Policy
                    </Link>
                  </li>
                  <Link to="/refund-policy" className="hover:text-blue-600">
                    Refund Policy
                  </Link>

                  <li>
                    <Link to="/terms-and-conditions">
                      {" "}
                      RigWorldJobs Policies
                    </Link>
                  </li>
                  <Link to="/shipping-policy" className="hover:text-blue-600">
                    Shipping Policy
                  </Link>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-md-4 col-6">
              <div className="footer-cl-5">
                <h6 className="ft-title">Download App</h6>
                <ul className="ft-download">
                  <li>
                    {" "}
                    <Link to="#">
                      <img
                        src={require("../../assets/images/review/btn3.png")}
                        alt="images"
                      />
                    </Link>
                  </li>
                  <li>
                    {" "}
                    <Link to="#">
                      <img
                        src={require("../../assets/images/review/btn4.png")}
                        alt="images"
                      />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bottom">
        <div className="tf-container">
          <div className="row">
            <div className="col-lg-6 col-md-6">
              <div className="bt-left">
                <div className="copyright">
                  ©2023 Themesflat. All Rights Reserved.
                </div>
                <div className="select-language">
                  <div className="dropdown" id="language">
                    <a className="btn-selector nolink input-form">
                      <span>
                        <img
                          src={require("../../assets/images/review/flag.png")}
                          alt=""
                        />
                      </span>
                      English
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6">
              <ul className="menu-bottom d-flex aln-center"></ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
