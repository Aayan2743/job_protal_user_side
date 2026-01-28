import React from "react";
import Header4 from "../components/header/Header4";
import Footer from "../components/footer";

export default function PrivacyPolicy() {
  return (
    <div>
        <Header4/>

    <div className="min-h-screen bg-gray-50 py-10 px-5">
          <div className="max-w-4xl mx-auto  rounded-xl  p-8 mt-5">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Privacy Policy
        </h1>

        <p className="text-gray-600 mb-4">
          RigWorldJobs.com values your privacy and is committed to safeguarding your personal information.
          This policy describes how we collect, use, and protect your data.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mb-3">Captured Information Details:</h2>
        <ul className="list-disc pl-6 text-gray-600 mb-6">
          <li>Personal details (name, email, contact number)</li>
          <li>Professional information (resume, skills, work history)</li>
          <li>Account information (login data, subscription activity)</li>
          <li>Billing information (for premium users)</li>
          <li>Technical information (browser, device, IP address)</li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-800 mb-3">Use of Information:</h2>
        <p className="text-gray-600 mb-6">
          Collected data is used to manage user accounts, process subscriptions, deliver job alerts,
          and improve platform performance.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mb-3">Data Protection:</h2>
        <p className="text-gray-600 mb-6">
          All information is stored securely in access-controlled cloud servers. RigWorldJobs.com 
          employs encryption and periodic audits to maintain data integrity.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mb-3">User Rights:</h2>
        <p className="text-gray-600 mb-6">
          Users can request access, correction, or deletion of personal information by contacting:
          <br />
          <a href="mailto:support@rigworldjobs.com" className="text-blue-600 underline">
            support@rigworldjobs.com
          </a>
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mb-3">Policy Updates:</h2>
        <p className="text-gray-600">
          This policy may be updated periodically. Users will be notified of significant
          changes through email or platform notifications.
        </p>
      </div>
      </div>
      <Footer/>
    </div>
  );
}
