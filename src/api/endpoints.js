// src/api/endpoints.js
export const ENDPOINTS = {
  NOAUTH: {
    LOGIN: "/login",
    SIGNUP: "/register",

//category

getcategory:"/get-categories",

//employee
signup:"/register-employer",
desi:"/all-designations",

//country
country:"/get-all-countries",


///contant us
admin:"/contact-us",

//forgot password
otp:"/otp-for-forgot-password",
verityotp:"/verify-otp",
reset:"/reset-password",




  },





  AUTH: {
    GET_ALL: "/jobs",
    CREATE: "/jobs",

//password

    CHANGE_PASSWORD: "/change-password",
    GET_MY_DETAILS: "/get-my-details",                 
    UPDATE_CANDIDATE_DETAILS: "/update-candidate-details", 



//profile


    experience: "/experience",
    education: "/education",
    project: "/project",
    language: "/language",   

  
    skills:"/all-skills",
    per:"/profile-score",
    LAN:"get-all-languages",


    deleteExperience: (id) => `/experience/${id}`,
    deleteEducation: (id) => `/education/${id}`,
    deleteProject: (id) => `/project/${id}`,
    deleteLanguage: (id) => `/language/${id}`, 


  

//employee
getemployeedetails:"/get-all-employers",
getemployebyid:(id)=>`/get-employer-details/${id}`,


////job

getalljob:"/get-all-jobs",
getjobid:(id)=>`/get-job-details/${id}`,


//like
updatelike:"/toggle-whishlist",
getallliked:"/get-all-my-whishlist-jobs",


//aplliedjobs
appliedjob:"/apply-to-job",
getjob:"/applied-jobs",



//dashboard
dashboard:"/get-dashboard-stats",



////////////////contactus
employer:"/employer-contact-us",



  },
};
