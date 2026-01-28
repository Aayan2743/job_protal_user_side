// src/api/AuthAPI.js
import apiClient from "./apiClient"; // no token needed
import { ENDPOINTS } from "./endpoints";
import apiAuthClient from  "./apiAuthClient"

export const AuthAPI = {
  login: (data) => apiClient.post(ENDPOINTS.NOAUTH.LOGIN, data),
  signup: (data) => apiClient.post(ENDPOINTS.NOAUTH.SIGNUP, data),
  registeremployer: (formData) =>
    apiClient.post(ENDPOINTS.NOAUTH.signup, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  desi:()=>apiClient.get(ENDPOINTS.NOAUTH.desi),


  /////profile
  getMyDetails: () => apiAuthClient.get(ENDPOINTS.AUTH.GET_MY_DETAILS),
  updateCandidateDetails: (payload) =>
    apiAuthClient.put(ENDPOINTS.AUTH.UPDATE_CANDIDATE_DETAILS, payload, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  changePassword: (data) => apiAuthClient.put(ENDPOINTS.AUTH.CHANGE_PASSWORD, data),

  getJobs: () => apiClient.get(ENDPOINTS.AUTH.GET_JOBS),
  createJob: (data) => apiClient.post(ENDPOINTS.AUTH.CREATE_JOB, data),


  //////employee
  getallemployee: (params = {}) => apiAuthClient.get(ENDPOINTS.AUTH.getemployeedetails, { params }),
  getidemployee:(id)=>apiClient.get(ENDPOINTS.AUTH.getemployebyid(id)),


  /////job
  getalljobs: (params = {}) => apiAuthClient.get(ENDPOINTS.AUTH.getalljob, { params }),

  getjobbyid:(id) =>apiAuthClient.get(ENDPOINTS.AUTH.getjobid(id)),


  //category
  getcategory:()=>apiClient.get(ENDPOINTS.NOAUTH.getcategory),


  //like
 updateLike: (data) => apiAuthClient.put(ENDPOINTS.AUTH.updatelike,data),
 getliked:()=>apiAuthClient.get(ENDPOINTS.AUTH.getallliked),



 ////////////////appliedjob
 appliedjob:(data)=>apiAuthClient.post(ENDPOINTS.AUTH.appliedjob,data),
 getappliedjob:()=>apiAuthClient.get(ENDPOINTS.AUTH.getjob),


 //country
  getcountry:()=>apiClient.get(ENDPOINTS.NOAUTH.country),

  ///////contactus

  employer:(data)=>apiAuthClient.post(ENDPOINTS.AUTH.employer,data),
  admin:(data)=>apiClient.post(ENDPOINTS.NOAUTH.admin, data),


  //dashboard
  dashboard:()=>apiAuthClient.get(ENDPOINTS.AUTH.dashboard),



  //forgot password
 otp:(data)=>apiClient.post(ENDPOINTS.NOAUTH.otp,data),
 verityotp:(data)=>apiClient.post(ENDPOINTS.NOAUTH.verityotp,data),
 reset:(data)=>apiClient.post(ENDPOINTS.NOAUTH.reset,data),



 //profile
 
 createExperience: (data) => apiAuthClient.post(ENDPOINTS.AUTH.experience, data),
  updateExperience: ( data) => apiAuthClient.post(ENDPOINTS.AUTH.experience, data),
  deleteExperience: (id) => apiAuthClient.delete(ENDPOINTS.AUTH.deleteExperience(id)),

  // EDUCATION
  createEducation: (data) => apiAuthClient.post(ENDPOINTS.AUTH.education, data),
  updateEducation: ( data) => apiAuthClient.post(ENDPOINTS.AUTH.education, data),
  deleteEducation: (id) => apiAuthClient.delete(ENDPOINTS.AUTH.deleteEducation(id)),

  // PROJECT
  createProject: (data) => apiAuthClient.post(ENDPOINTS.AUTH.project, data),
  updateProject: ( data) => apiAuthClient.post(ENDPOINTS.AUTH.project, data),
  deleteProject: (id) => apiAuthClient.delete(ENDPOINTS.AUTH.deleteProject(id)),

  // LANGUAGE
  createLanguage: (data) => apiAuthClient.post(ENDPOINTS.AUTH.language, data),
  updateLanguage: (data) => apiAuthClient.post(ENDPOINTS.AUTH.language, data),
  deleteLanguage: (id) => apiAuthClient.delete(ENDPOINTS.AUTH.deleteLanguage(id)),

  //skills
  getskills:()=>apiAuthClient.get(ENDPOINTS.AUTH.skills),
  getprofilestat:()=>{return apiAuthClient.get(ENDPOINTS.AUTH.per)},
  getlan:()=>apiAuthClient.get(ENDPOINTS.AUTH.LAN),

};
