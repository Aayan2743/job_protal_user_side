
import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  useRoutes,
} from "react-router-dom";
import './App.css'
import Home_v8 from "./pages/Home_v8";
import Joblist_v1 from "./pages/Joblist_v1";
import Jobsingle_v1 from "./pages/Jobsingle_v1";
import Employer_v1 from "./pages/Employer_v1";
import Employersingle_v1 from "./pages/Employersingle_v1";
import EmployerReview from "./pages/EmployerReview";
import Employernotfound from "./pages/Employernotfound";
import Candidates_v1 from "./pages/Candidates_v1";
import SampleCV from "./pages/SampleCV";
import SampleCVdetails from "./pages/SampleCVdetails";
import SampleCVslidebar from "./pages/SampleCVslidebar";
import Candidatesingle_v1 from "./pages/Candidatesingle_v1";
import Shop from "./pages/Shop";
import Shopsingle from "./pages/Shopsingle";
import Shoppingcart from "./pages/Shoppingcart";
import Checkout from "./pages/Checkout";
import AboutUs from "./pages/AboutUs";
import Faqs from "./pages/Faqs";
import Termsofuse from "./pages/Termsofuse";
import Pricing from "./pages/Pricing";
import Login from "./pages/Login";
import CreateAccount from "./pages/CreateAccount";
import ContactUs from "./pages/ContactUs";
import Preloader from "./components/preloader";
import ScrollToTop from "./ScrollToTop";
import Candidatedashboard from "./pages/Candidatedashboard";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ApplicantTerms from "./pages/ApplicantTerms";
import RefundPolicy from "./pages/RefundPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import ShippingPolicy from "./pages/ShippingPolicy";




import Signup from "./pages/Signup"
import ForgotPassword from "./pages/auth/ForgotPassword";
import VerifyOtp from "./pages/auth/VerifyOtp";
import ResetPassword from "./pages/auth/ResetPassword";
import { setLoadingHandler } from "./api/apiClient";
import { LoadingProvider, useLoading } from "./context/LoadingContext";
import GlobalLoader from "./components/GlobalLoader";

const App = () => {
  let routes = useRoutes([
    { path: "/", element: <Home_v8 /> },
    { path: "/home_v8", element: <Home_v8 /> },
    { path: "/joblist_v1", element: <Joblist_v1 /> },
    ,
    { path:"/jobsingle_v1/:id",element: <Jobsingle_v1 /> },
    { path: "/employers_v1", element: <Employer_v1 /> },
    { path: "/Employersingle_v1/:id", element: <Employersingle_v1 /> },
    { path: "/employerreview", element: <EmployerReview /> },
    { path: "/employernotfound", element: <Employernotfound /> },
    { path: "/candidates_v1", element: <Candidates_v1 /> },
    // 🔹 Nested dashboard routes enabled with /* 
    { path: "/candidate-dashboard/*", element: <Candidatedashboard /> },
     { path:"/privacy-policy", element:<PrivacyPolicy />},
    { path: "/samplecv", element: <SampleCV /> },
    { path: "/samplecvdetails", element: <SampleCVdetails /> },
    { path: "/samplecvslidebar", element: <SampleCVslidebar /> },
    { path: "/candidatesingle_v1", element: <Candidatesingle_v1 /> },
    { path: "/shop", element: <Shop /> },
    { path: "/shopsingle", element: <Shopsingle /> },
    { path: "/shoppingcart", element: <Shoppingcart /> },
    { path: "/checkout", element: <Checkout /> },
    { path: "/aboutus", element: <AboutUs /> },
    { path: "/faqs", element: <Faqs /> },
    { path: "/termsofuse", element: <Termsofuse /> },
    { path: "/pricing", element: <Pricing /> },
    { path: "/login", element: <Login /> },
    { path: "/createaccount", element: <CreateAccount /> },
    { path: "/contactus", element: <ContactUs /> },
    { path:"/Signup",element:<Signup/>},
  {path:"/applicant-terms", element:<ApplicantTerms />},
  {path:"/refund-policy", element:<RefundPolicy />} , 
{path:"/terms-and-conditions" ,element:<TermsAndConditions />},

{path:"/shipping-policy", element:<ShippingPolicy />} ,

    { path:"/forgot-password", element:<ForgotPassword />},
    { path:"/verify-otp", element:<VerifyOtp />},
    {path:"/reset-password" ,element:<ResetPassword />},
  ]);
  return routes;
};



const AppWrapperContent = () => {
  const [pageLoading, setPageLoading] = useState(true);
  const { setLoading } = useLoading();

  useEffect(() => {
    // initial page load
    setTimeout(() => setPageLoading(false), 1000);

    // connect apiClient to global loader
    setLoadingHandler(setLoading);
  }, [setLoading]);

  return (
    <>
      {pageLoading && <Preloader />}
      <GlobalLoader />
      {!pageLoading && <App />}
    </>
  );
};


const AppWrapper = () => (
  <LoadingProvider>
    <Router>
      <ScrollToTop />
      <AppWrapperContent />
    </Router>
  </LoadingProvider>
);

export default AppWrapper;

