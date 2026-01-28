import React from "react";
import PropTypes from "prop-types";
import Breadcrumb from "../components/breadcrumb";
import Footer from "../components/footer";
import { Link } from "react-router-dom";
import Gotop from "../components/gotop";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import { Collapse } from "react-collapse";
import logo from "../assets/images/logo.png";
import { useState } from "react";
import Header4 from "../components/header/Header4";

Checkout.propTypes = {};

function Checkout(props) {
  const [toggle, setToggle] = useState({
    key: "",
    status: false,
  });
  const [isShowMobile, setShowMobile] = useState(false);

  const handleToggle = (key) => {
    if (toggle.key === key) {
      setToggle({
        status: false,
      });
    } else {
      setToggle({
        status: true,
        key,
      });
    }
  };

  const handleMobile = () => {
    const getMobile = document.querySelector(".menu-mobile-popup");
    setShowMobile(!isShowMobile);
    !isShowMobile
      ? getMobile.classList.add("modal-menu--open")
      : getMobile.classList.remove("modal-menu--open");
  };

  return (
    <>
      <div className="menu-mobile-popup">
        <div className="modal-menu__backdrop" onClick={handleMobile}></div>
        <div className="widget-filter">
          <div className="mobile-header">
            <div id="logo" className="logo">
              <Link to="/">
                <img className="site-logo" src={logo} alt="Image" />
              </Link>
            </div>
            <Link className="title-button-group" onClick={handleMobile}>
              <i className="icon-close"></i>
            </Link>
          </div>

          <Tabs className="tf-tab">
           {/* <TabList className="menu-tab">
              <Tab className="user-tag">Menu</Tab>
              <Tab className="user-tag">Categories</Tab> 
            </TabList> */}

            <div className="content-tab">
              <TabPanel className="header-ct-center menu-moblie animation-tab">
                <div className="nav-wrap">
                  <nav className="main-nav mobile">
                    <ul id="menu-primary-menu" className="menu">
                      <li className="menu-item menu-item-has-children-mobile">
                        <Link
                          to="#"
                          className="iteam-menu"
                          onClick={() => {
                            handleToggle("home");
                          }}
                        >
                          Home
                        </Link>
                        <Collapse isOpened={toggle.key === "home"}>
                          <ul
                            className="sub-menu-mobile"
                            style={{
                              display: `${
                                toggle.key === "home" ? "block" : "none"
                              }`,
                            }}
                          >
                          </ul>
                        </Collapse>
                      </li>

                      <li className="menu-item menu-item-has-children-mobile">
                        <Link
                          to="/joblist_v1"
                          className="iteam-menu"
                          onClick={() => {
                            handleToggle("job");
                          }}
                        >
                          Find jobs
                        </Link>
                        <Collapse isOpened={toggle.key === "job"}>
                          <ul
                            className="sub-menu-mobile"
                            style={{
                              display: `${
                                toggle.key === "job" ? "block" : "none"
                              }`,
                            }}
                          >
                                                    </ul>
                        </Collapse>
                      </li>

                      <li className="menu-item menu-item-has-children-mobile">
                        <Link
                          to="employers_v1"
                          className="iteam-menu"
                          onClick={() => {
                            handleToggle("employers");
                          }}
                        >
                          Employers
                        </Link>
                        <Collapse isOpened={toggle.key === "employers"}>
                          <ul
                            className="sub-menu-mobile"
                            style={{
                              display: `${
                                toggle.key === "employers" ? "block" : "none"
                              }`,
                            }}
                          >
                          
                          </ul>
                        </Collapse>
                      </li>
                      <li className="menu-item menu-item-has-children-mobile">
                        <Link
                          to="/candidates_v1"
                          className="iteam-menu"
                          onClick={() => {
                            handleToggle("candidate");
                          }}
                        >
                          Candidates
                        </Link>
                        <Collapse isOpened={toggle.key === "candidate"}>
                          <ul
                            className="sub-menu-mobile"
                            style={{
                              display: `${
                                toggle.key === "candidate" ? "block" : "none"
                              }`,
                            }}
                          >
                        
                          </ul>
                        </Collapse>
                      </li>
                     
                      <li className="menu-item menu-item-has-children-mobile current-item">
                        <Link
                          to="#"
                          className="iteam-menu"
                          onClick={() => {
                            handleToggle("pages");
                          }}
                        >
                          Pages
                        </Link>
                        <Collapse isOpened={toggle.key === "pages"}>
                          <ul
                            className="sub-menu-mobile"
                            style={{
                              display: `${
                                toggle.key === "pages" ? "block" : "none"
                              }`,
                            }}
                          >
                            <li className="menu-item menu-item-mobile">
                              <Link to="/aboutus">About Us</Link>
                            </li>
                            <li className="menu-item menu-item-mobile">
                              <Link to="/faqs">FAQS</Link>
                            </li>
                            <li className="menu-item menu-item-mobile">
                              <Link to="/termsofuse">Terms Of Use</Link>
                            </li>
                            <li className="menu-item menu-item-mobile current-item">
                              <Link to="#">Checkout</Link>
                            </li>
                            {/* <li className="menu-item menu-item-mobile">
                              <Link to="/login">Login</Link>
                            </li>
                            <li className="menu-item menu-item-mobile">
                              <Link to="/createaccount">Create Account</Link>
                            </li> */}
                            <li className="menu-item menu-item-mobile">
                              <Link to="/contactus">Contact Us</Link>
                            </li>
                          </ul>
                        </Collapse>
                      </li>
                    </ul>
                  </nav>
                </div>
              </TabPanel>

              <TabPanel className="categories animation-tab">
                <div className="sub-categorie-mobile">
                  <ul className="pop-up">
                    <li className="categories-mobile">
                      <Link to="/jobsingle_v1">
                        <span className="icon-categorie-1"></span>Design &
                        Creative
                      </Link>
                    </li>
                    <li className="categories-mobile">
                      <Link to="/jobsingle_v1">
                        <span className="icon-categorie-8"></span>Digital
                        Marketing
                      </Link>
                    </li>
                    <li className="categories-mobile">
                      <Link to="/jobsingle_v1">
                        <span className="icon-categorie-2"></span>Development &
                        IT
                      </Link>
                    </li>
                    <li className="categories-mobile">
                      <Link to="/jobsingle_v1">
                        <span className="icon-categorie-3"></span>Music & Audio
                      </Link>
                    </li>
                    <li className="categories-mobile">
                      <Link to="/jobsingle_v1">
                        <span className="icon-categorie-4"></span>Finance &
                        Accounting
                      </Link>
                    </li>
                    <li className="categories-mobile">
                      <Link to="/jobsingle_v1">
                        <span className="icon-categorie-5"></span>Programming &
                        Tech
                      </Link>
                    </li>
                    <li className="categories-mobile">
                      <Link to="/jobsingle_v1">
                        <span className="icon-categorie-6"></span>Video &
                        Animation
                      </Link>
                    </li>
                    <li className="categories-mobile">
                      <Link to="/jobsingle_v1">
                        <span className="icon-categorie-7"></span>Writing &
                        translation
                      </Link>
                    </li>
                  </ul>
                </div>
              </TabPanel>
            </div>
          </Tabs>

         

          <div className="mobile-footer">
            <div className="icon-infor d-flex aln-center">
              <div className="icon">
                <span className="icon-call-calling">
                  <span className="path1"></span>
                  <span className="path2"></span>
                  <span className="path3"></span>
                  <span className="path4"></span>
                </span>
              </div>
              <div className="content">
                <p>Need help? 24/7</p>
                <h6>
                  <Link to="tel:0123456678">001-1234-88888</Link>
                </h6>
              </div>
            </div>
            <div className="wd-social d-flex aln-center">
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
                <li>
                  <Link to="#">
                    <i className="icon-twitter"></i>
                  </Link>
                </li>
                <li>
                  <Link to="#">
                    <i className="icon-pinterest"></i>
                  </Link>
                </li>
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
      <Header4 clname="actPage4" handleMobile={handleMobile} />
      <Breadcrumb title="Shop" className="breadcrumb-section" />
      <section className="checkout-section">
        <div className="tf-container">
          <div className="bg-coupon">
            <p>
              Have a coupon?<Link to="#"> Click here to enter your code</Link>
            </p>
          </div>

          <div className="row">
            <div className="col-lg-7">
              <div className="form-candidate form-checkout form-stc">
                <div className="group-title">
                  <h6>Billing Details</h6>
                </div>
                <form method="post">
                  <div className="group-input">
                    <div className="ip">
                      <label>First Name</label>
                      <input type="text" defaultValue="Tony Nguyen |" />
                    </div>
                    <div className="ip">
                      <label>Last Name</label>
                      <input type="text" defaultValue="Last Name" />
                    </div>
                  </div>
                  <div className="group-input-st1">
                    <label>Country/Region</label>
                    <input type="text" defaultValue="United State" />
                  </div>
                  <div className="group-input-st1">
                    <label>Town/City</label>
                    <input type="text" />
                  </div>
                  <div className="group-input-st1">
                    <label>Address</label>
                    <input type="text" placeholder="Street Adress" />
                  </div>
                  <div className="group-input-st1">
                    <label>Postal Code</label>
                    <input type="email" placeholder="Code" />
                  </div>
                  <div className="group-input-st1">
                    <label>Phone Number</label>
                    <input type="number" />
                  </div>
                  <div className="group-input-st1">
                    <label>Email or Phone Number:</label>
                    <input type="email" />
                  </div>
                  <div className="group-ant-choice st">
                    <div className="sub-ip">
                      <input type="checkbox" />
                      &ensp;Create an account
                    </div>
                    <div className="sub-ip">
                      <input type="checkbox" />
                      &ensp;Ship to a different address?
                    </div>
                  </div>
                  <div className="ip out group-note">
                    <label>Note Order:</label>
                    <textarea placeholder="Write note"></textarea>
                  </div>
                </form>
              </div>
            </div>
            <div className="col-lg-5 sticky-sidebar">
              <div className="shop-content margin content-stc">
                <div className="wd-order">
                  <h5>Your Order</h5>
                  <div className="bg-checkout">
                    <div className="product-list">
                      <div className="product-item">
                        <div className="info">
                          <img
                            src={require("../assets/images/pages/shop-5.jpg")}
                            alt="image"
                          />
                          <h6>
                            <Link to="#">Manager Onboarding</Link>
                          </h6>
                        </div>
                        <span className="price">1 x $7.26</span>
                      </div>
                      <div className="product-item">
                        <div className="info">
                          <img
                            src={require("../assets/images/pages/shop-2.jpg")}
                            alt="image"
                          />
                          <h6>
                            <Link to="#">Switchers</Link>
                          </h6>
                        </div>
                        <span className="price">2 x $6.26</span>
                      </div>
                      <div className="product-item">
                        <div className="info">
                          <img
                            src={require("../assets/images/pages/shop-6.jpg")}
                            alt="image"
                          />
                          <h6>
                            <Link to="#">Finance for managers</Link>
                          </h6>
                        </div>
                        <span className="price">1 x $5.26</span>
                      </div>
                    </div>
                    <div className="group-shipping">
                      <h6>Shiping</h6>
                      <ul>
                        <li className="shipping-item">
                          <p>
                            Shipping from <Link to="#"> Adam State</Link>
                          </p>{" "}
                          <span>Free</span>
                        </li>
                        <li className="shipping-item">
                          <p>
                            Shipping from <Link to="#">United State</Link>
                          </p>{" "}
                          <span>$19.8</span>
                        </li>
                      </ul>
                    </div>
                    <div className="group-total">
                      <h6>Subtotal</h6>
                      <span>$168.00</span>
                    </div>
                  </div>
                </div>
                <div className="wd-payment">
                  <h5>Payment Method</h5>
                  <form className="bg-checkout">
                    <div className="group-input">
                      <input type="radio" defaultChecked name="radio" />
                      <div className="inner-right">
                        <label>Direct bank transfer</label>
                        <p>
                          Make your payment directly into our bank account. Your
                          order will not be shipped until the funds have cleared
                          in our account.
                        </p>
                      </div>
                    </div>
                    <div className="group-input">
                      <input type="radio" name="radio" />
                      <span className="checkmark"></span>
                      <label>Cash on delivery</label>
                    </div>
                    <div className="group-input">
                      <input type="radio" name="radio" />
                      <label>PayPal</label>
                    </div>
                    <button type="submit" className="btn-payment">
                      Place Order
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <Gotop />
    </>
  );
}

export default Checkout;
