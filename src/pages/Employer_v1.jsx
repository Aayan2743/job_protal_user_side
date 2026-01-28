
// import React, { useEffect, useState } from "react";
// import PropTypes from "prop-types";
// import Breadcrumb from "../components/breadcrumb";
// import Form2 from "../components/formsearch/Form2";
// import EmpSec1 from "../components/employer/EmpSec1";
// import Gotop from "../components/gotop";
// import { Link } from "react-router-dom";
// import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
// import { Collapse } from "react-collapse";
// import logo from "../assets/images/logo.png";
// import Header4 from "../components/header/Header4";
// import { AuthAPI } from "../api/AuthAPI"; // ✅ ensure this import is correct
// import Footer from "../components/footer";

// Employer_v1.propTypes = {};

// function Employer_v1() {
//   const [toggle, setToggle] = useState({ key: "", status: false });
//   const [isShowMobile, setShowMobile] = useState(false);
//   const [employers, setEmployers] = useState([]); // ✅ store API data

//   useEffect(() => {
//     fetchEmployerData();
//   }, []);

//   const fetchEmployerData = async () => {
//     try {
//       const response = await AuthAPI.getallemployee();
//       if (response?.data) {
//         setEmployers(response.data.data); // ✅ setting fetched data
//       }
//     } catch (error) {
//       console.error("Error fetching employer data:", error);
//     }
//   };

//   const handleToggle = (key) => {
//     setToggle((prev) =>
//       prev.key === key ? { status: false } : { status: true, key }
//     );
//   };

//   const handleMobile = () => {
//     const getMobile = document.querySelector(".menu-mobile-popup");
//     setShowMobile(!isShowMobile);
//     !isShowMobile
//       ? getMobile.classList.add("modal-menu--open")
//       : getMobile.classList.remove("modal-menu--open");
//   };

//   return (
//     <>
//       <div className="menu-mobile-popup">
//         <div className="modal-menu__backdrop" onClick={handleMobile}></div>
//         <div className="widget-filter">
//           <div className="mobile-header">
//             <div id="logo" className="logo">
//               <Link to="/">
//                 <img className="site-logo" src={logo} alt="Image" />
//               </Link>
//             </div>
//             <Link className="title-button-group" onClick={handleMobile}>
//               <i className="icon-close"></i>
//             </Link>
//           </div>

//           <Tabs className="tf-tab">
//            {/* <TabList className="menu-tab">
//               <Tab className="user-tag">Menu</Tab>
//               <Tab className="user-tag">Categories</Tab> 
//             </TabList> */}

//             <div className="content-tab">
//               <TabPanel className="header-ct-center menu-moblie animation-tab">
//                 <div className="nav-wrap">
//                   <nav className="main-nav mobile">
//                     <ul id="menu-primary-menu" className="menu">
//                       <li className="menu-item menu-item-has-children-mobile">
//                         <Link
//                           to="/"
//                           className="iteam-menu"
//                           onClick={() => {
//                             handleToggle("home");
//                           }}
//                         >
//                           Home
//                         </Link>
//                         <Collapse isOpened={toggle.key === "home"}>
//                           <ul
//                             className="sub-menu-mobile"
//                             style={{
//                               display: `${
//                                 toggle.key === "home" ? "block" : "none"
//                               }`,
//                             }}
//                           >
                          
//                           </ul>
//                         </Collapse>
//                       </li>

//                       <li className="menu-item menu-item-has-children-mobile">
//                         <Link
//                           to="/joblist_v1"
//                           className="iteam-menu"
//                           onClick={() => {
//                             handleToggle("job");
//                           }}
//                         >
//                           Find jobs
//                         </Link>
//                         <Collapse isOpened={toggle.key === "job"}>
//                           <ul
//                             className="sub-menu-mobile"
//                             style={{
//                               display: `${
//                                 toggle.key === "job" ? "block" : "none"
//                               }`,
//                             }}
//                           >
                           
//                           </ul>
//                         </Collapse>
//                       </li>

//                       <li className="menu-item menu-item-has-children-mobile current-item">
//                         <Link
//                           to="#"
//                           className="iteam-menu"
//                           onClick={() => {
//                             handleToggle("employers");
//                           }}
//                         >
//                           Employers
//                         </Link>
//                         <Collapse isOpened={toggle.key === "employers"}>
//                           <ul
//                             className="sub-menu-mobile"
//                             style={{
//                               display: `${
//                                 toggle.key === "employers" ? "block" : "none"
//                               }`,
//                             }}
//                           >
//                         </ul>
//                         </Collapse>
//                       </li>
//                       <li className="menu-item menu-item-has-children-mobile">
//                         <Link
//                           to="/candidates_v1"
//                           className="iteam-menu"
//                           onClick={() => {
//                             handleToggle("candidate");
//                           }}
//                         >
//                           Candidates
//                         </Link>
//                         <Collapse isOpened={toggle.key === "candidate"}>
//                           <ul
//                             className="sub-menu-mobile"
//                             style={{
//                               display: `${
//                                 toggle.key === "candidate" ? "block" : "none"
//                               }`,
//                             }}
//                           >
                           
//                           </ul>
//                         </Collapse>
//                       </li>
                      
//                       <li className="menu-item menu-item-has-children-mobile">
//                         <Link
//                           to="#"
//                           className="iteam-menu"
//                           onClick={() => {
//                             handleToggle("pages");
//                           }}
//                         >
//                           Pages
//                         </Link>
//                         <Collapse isOpened={toggle.key === "pages"}>
//                           <ul
//                             className="sub-menu-mobile"
//                             style={{
//                               display: `${
//                                 toggle.key === "pages" ? "block" : "none"
//                               }`,
//                             }}
//                           >
//                             <li className="menu-item menu-item-mobile">
//                               <Link to="/aboutus">About Us</Link>
//                             </li>
//                             <li className="menu-item menu-item-mobile">
//                               <Link to="/faqs">FAQS</Link>
//                             </li>
//                             <li className="menu-item menu-item-mobile">
//                               <Link to="/termsofuse">Terms Of Use</Link>
//                             </li>
//                             <li className="menu-item menu-item-mobile">
//                               <Link to="/checkout">Checkout</Link>
//                             </li>
//                             <li className="menu-item menu-item-mobile">
//                               <Link to="/login">Login</Link>
//                             </li>
//                             <li className="menu-item menu-item-mobile">
//                               <Link to="/createaccount">Create Account</Link>
//                             </li>
//                             <li className="menu-item menu-item-mobile">
//                               <Link to="/contactus">Contact Us</Link>
//                             </li>
//                           </ul>
//                         </Collapse>
//                       </li>
//                     </ul>
//                   </nav>
//                 </div>
//               </TabPanel>

//               <TabPanel className="categories animation-tab">
//                 <div className="sub-categorie-mobile">
//                   <ul className="pop-up">
//                     <li className="categories-mobile">
//                       <Link to="/jobsingle_v1">
//                         <span className="icon-categorie-1"></span>Design &
//                         Creative
//                       </Link>
//                     </li>
//                     <li className="categories-mobile">
//                       <Link to="/jobsingle_v1">
//                         <span className="icon-categorie-8"></span>Digital
//                         Marketing
//                       </Link>
//                     </li>
//                     <li className="categories-mobile">
//                       <Link to="/jobsingle_v1">
//                         <span className="icon-categorie-2"></span>Development &
//                         IT
//                       </Link>
//                     </li>
//                     <li className="categories-mobile">
//                       <Link to="/jobsingle_v1">
//                         <span className="icon-categorie-3"></span>Music & Audio
//                       </Link>
//                     </li>
//                     <li className="categories-mobile">
//                       <Link to="/jobsingle_v1">
//                         <span className="icon-categorie-4"></span>Finance &
//                         Accounting
//                       </Link>
//                     </li>
//                     <li className="categories-mobile">
//                       <Link to="/jobsingle_v1">
//                         <span className="icon-categorie-5"></span>Programming &
//                         Tech
//                       </Link>
//                     </li>
//                     <li className="categories-mobile">
//                       <Link to="/jobsingle_v1">
//                         <span className="icon-categorie-6"></span>Video &
//                         Animation
//                       </Link>
//                     </li>
//                     <li className="categories-mobile">
//                       <Link to="/jobsingle_v1">
//                         <span className="icon-categorie-7"></span>Writing &
//                         translation
//                       </Link>
//                     </li>
//                   </ul>
//                 </div>
//               </TabPanel>
//             </div>
//           </Tabs>

         

//           <div className="mobile-footer">
//             <div className="icon-infor d-flex aln-center">
//               <div className="icon">
//                 <span className="icon-call-calling">
//                   <span className="path1"></span>
//                   <span className="path2"></span>
//                   <span className="path3"></span>
//                   <span className="path4"></span>
//                 </span>
//               </div>
//               <div className="content">
//                 <p>Need help? 24/7</p>
//                 <h6>
//                   <Link to="tel:0123456678">001-1234-88888</Link>
//                 </h6>
//               </div>
//             </div>
//             <div className="wd-social d-flex aln-center">
//               <ul className="list-social d-flex aln-center">
//                 <li>
//                   <Link to="#">
//                     <i className="icon-facebook"></i>
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="#">
//                     <i className="icon-linkedin2"></i>
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="#">
//                     <i className="icon-twitter"></i>
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="#">
//                     <i className="icon-pinterest"></i>
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="#">
//                     <i className="icon-instagram1"></i>
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="#">
//                     <i className="icon-youtube"></i>
//                   </Link>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>
//       <Header4 clname="actEm1" handleMobile={handleMobile} />
//       <Breadcrumb title="Employers" className="breadcrumb-section" />
//       <Form2 />
     
//       <EmpSec1 data={employers} />
//        <Footer/>
//       <Gotop />
//     </>
//   );
// }

// export default Employer_v1;





// src/pages/Employer_v1.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../components/breadcrumb";
import Form2 from "../components/formsearch/Form2";
import EmpSec1 from "../components/employer/EmpSec1";
import Gotop from "../components/gotop";
import Header4 from "../components/header/Header4";
import Footer from "../components/footer";
import { AuthAPI } from "../api/AuthAPI";
import logo from "../assets/images/logo.png";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import { Collapse } from "react-collapse";

function Employer_v1() {
  const [toggle, setToggle] = useState({ key: "", status: false });
  const [isShowMobile, setShowMobile] = useState(false);
  const [employers, setEmployers] = useState([]);

  const cleanParams = (obj = {}) =>
    Object.fromEntries(
      Object.entries(obj).filter(([k, v]) => v !== undefined && v !== null && String(v).trim() !== "")
    );

  const fetchEmployerData = async (params = {}) => {
    const q = cleanParams(params);
    try {
      console.log("Fetching employers with params:", q);
      const response = await AuthAPI.getallemployee(q);
      const list = response?.data?.data || [];
      setEmployers(list);
      console.log("Got employers:", list.length);
    } catch (error) {
      console.error("Error fetching employer data:", error);
      setEmployers([]);
    }
  };

  useEffect(() => {
    fetchEmployerData(); // initial load with no filters
  }, []);

  const handleToggle = (key) => {
    setToggle((prev) => (prev.key === key ? { status: false } : { status: true, key }));
  };

  const handleMobile = () => {
    const getMobile = document.querySelector(".menu-mobile-popup");
    setShowMobile(!isShowMobile);
    !isShowMobile ? getMobile.classList.add("modal-menu--open") : getMobile.classList.remove("modal-menu--open");
  };

  return (
    <>
      <div className="menu-mobile-popup">
        <div className="modal-menu__backdrop" onClick={handleMobile}></div>
        {/* mobile widget content omitted for brevity — keep your existing content */}
      </div>

      <Header4 clname="actEm1" handleMobile={handleMobile} />
      <Breadcrumb title="Employers" className="breadcrumb-section" />

      {/* Pass the page-level fetch function as onSearch so form triggers filtered fetch */}
      <Form2 onSearch={fetchEmployerData} />

      {/* EmpSec1 will re-render when `employers` changes */}
      <EmpSec1 data={employers} />
      <Footer />
      <Gotop />
    </>
  );
}

export default Employer_v1;
