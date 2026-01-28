import React from "react";
import Header4 from "../components/header/Header4";
import Footer from "../components/footer";

export default function CompanyTerms() {
  return (
    <div>
      <Header4/>
   
    <div className="min-h-screen bg-gray-50 py-10 px-5">
      <div className="max-w-4xl mx-auto  rounded-xl  p-8 leading-relaxed mt-5">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Company Terms & Conditions
        </h1>

        <p className="text-gray-600 mb-4">
          These Terms and Conditions apply to companies, employers, and recruiters
          (<strong>“Company Users”</strong>) using RigWorldJobs.com for posting jobs or accessing subscribed services.
        </p>

        <ol className="list-decimal pl-6 space-y-4 text-gray-700">
          <li>
            <strong>Account Creation</strong> – Companies must register using valid business credentials.
            RigWorldJobs.com may verify authenticity before granting access.
          </li>

          <li>
            <strong>Use of Services</strong> – Employers can post jobs, search candidate databases, and
            purchase premium subscriptions. <br />
            <span className="text-red-600 font-semibold">
              Misuse of candidate data is strictly prohibited.
            </span>
          </li>

          <li>
            <strong>Payments</strong> – All payments for subscriptions or job postings must be made
            through approved payment channels. <br />
            Fees are <strong>non-refundable</strong> unless stated otherwise in writing.
          </li>

          <li>
            <strong>Data Handling</strong> – Companies must comply with applicable data protection laws
            when handling candidate information obtained from RigWorldJobs.com.
          </li>

          <li>
            <strong>Content Responsibility</strong> – Employers are solely responsible for the accuracy
            and legality of job postings. Any misleading, false or illegal job listings may result in
            suspension or removal.
          </li>

          <li>
            <strong>Intellectual Property</strong> – All platform content, branding, and software remain
            the exclusive property of RigWorldJobs.com and may not be reproduced or distributed
            without permission.
          </li>

          <li>
            <strong>Termination</strong> – RigWorldJobs.com may suspend or terminate a company’s access
            for misuse, non-payment, or violation of these terms.
          </li>
        </ol>

        <p className="text-gray-600 mt-8">
          For clarification or support, contact:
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
