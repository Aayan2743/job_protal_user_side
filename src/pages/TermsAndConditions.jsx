import React from "react";
import Header4 from "../components/header/Header4";
import Footer from "../components/footer";

export default function TermsAndConditions() {
  return (
    <div>
       <Header4/>
    <div className="min-h-screen bg-gray-50 py-10 px-5">
     
      <div className="max-w-4xl mx-auto  rounded-xl p-8 leading-relaxed mt-5">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Terms & Conditions
        </h1>

        <p className="text-gray-600 mb-4">
          Welcome to RigWorldJobs.com. By accessing or using our platform, you agree to comply with
          the following Terms and Conditions. These terms govern your access to and use of the
          RigWorldJobs.com website, including all services, subscriptions, and content made available to you.
        </p>

        <ol className="list-decimal pl-6 space-y-4 text-gray-700">

          <li>
            <strong>Use of Service</strong> – RigWorldJobs.com is a job listing platform focused on the oil and gas
            industry. Users may create accounts, post or view job listings, and subscribe to premium services.
            You agree to use this website only for lawful purposes and in compliance with all applicable laws and regulations.
          </li>

          <li>
            <strong>Account Responsibility</strong> – You are responsible for maintaining the confidentiality
            of your account login details. RigWorldJobs.com reserves the right to suspend or terminate
            accounts that violate these terms.
          </li>

          <li>
            <strong>Subscription and Payment</strong> – Certain services may require paid subscription.
            By subscribing, you authorize RigWorldJobs.com to process payments through your selected method.
            Subscription fees are <strong>non-refundable</strong> except where stated in our Refund Policy.
          </li>

          <li>
            <strong>Intellectual Property</strong> – All logos, text, graphics, data, and platform content
            belong to RigWorldJobs.com and may not be reproduced, distributed, or used without prior written permission.
          </li>

          <li>
            <strong>Limitation of Liability</strong> – RigWorldJobs.com is not liable for any losses,
            damages, or disputes arising from the use of the platform, including inaccurate job listings or interactions
            with third parties.
          </li>

          <li>
            <strong>Governing Law</strong> – These terms are governed by the laws of India.
            Any legal disputes shall be resolved within the jurisdiction of Bengaluru, India.
          </li>
        </ol>

        <p className="text-gray-600 mt-8">
          For any questions or clarification, contact us at:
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
