import React from "react";
import Header4 from "../components/header/Header4";
import Footer from "../components/footer";


export default function ApplicantTerms() {
  return (
    <div>
        <Header4/>
      
    <div className="min-h-screen bg-gray-50 py-10 px-5">
     
      <div className="max-w-4xl mx-auto  rounded-xl p-8 leading-relaxed mt-5">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Applicant Terms & Conditions
        </h1>

        <p className="text-gray-600 mb-4">
          These Terms and Conditions govern your use of RigWorldJobs.com as an <strong>Applicant</strong> (job seeker).
          By registering or using this platform, you agree to comply with the following terms:
        </p>

        <ol className="list-decimal pl-6 space-y-4 text-gray-700">
          <li>
            <strong>Eligibility</strong> – You must be at least 18 years old to create an account and apply for jobs on RigWorldJobs.com.
          </li>
          <li>
            <strong>Account Responsibility</strong> – You are responsible for maintaining the confidentiality of your login credentials.
            All activities under your account will be considered your actions.
          </li>
          <li>
            <strong>Use of Platform</strong> – Applicants may search and apply for jobs, create professional profiles, and subscribe to optional premium services.
            The platform must not be used for fraudulent or misleading purposes.
          </li>
          <li>
            <strong>Subscription & Payment</strong> – Premium services, if purchased, are billed on a subscription basis.
            Refunds are governed by the Refund Policy.
          </li>
          <li>
            <strong>Prohibited Conduct</strong> – Applicants shall not post false information, impersonate others,
            or attempt to breach platform security.
          </li>
          <li>
            <strong>Limitation of Liability</strong> – RigWorldJobs.com does not guarantee job placement or the
            authenticity of third-party listings.
          </li>
          <li>
            <strong>Termination</strong> – RigWorldJobs.com reserves the right to suspend or terminate any account
            found in violation of these terms.
          </li>
          <li>
            <strong>Governing Law</strong> – These Terms are governed by the laws of India. Any disputes shall be
            handled in Bengaluru, India.
          </li>
        </ol>

        <p className="text-gray-600 mt-8">
          If you have any questions regarding these terms, please contact:
          <br />
          <a href="mailto:support@rigworldjobs.com" className="text-blue-600 underline">
            support@rigworldjobs.com
          </a>
        </p>
      </div>
      </div>
      <Footer/>
    </div>
  );
}
