import React from "react";
import Header4 from "../components/header/Header4";
import Footer from "../components/footer";

export default function RefundPolicy() {
  return (
    <div>
      <Header4/>
    <div className="min-h-screen bg-gray-50 py-10 px-5">
     
      <div className="max-w-4xl mx-auto  rounded-xl  p-8 leading-relaxed mt-5">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Refund Policy
        </h1>

        <p className="text-gray-600 mb-4">
          This Refund Policy applies only to <strong>Applicants</strong> who purchase premium or
          subscription-based services on RigWorldJobs.com.
        </p>

        <ol className="list-decimal pl-6 space-y-4 text-gray-700">
          <li>
            <strong>Eligibility for Refunds</strong> – Refunds are available only for cases such as:
            <ul className="list-disc pl-6 mt-2">
              <li>Duplicate payment</li>
              <li>Technical issues preventing service access</li>
              <li>Non-provision of purchased services</li>
            </ul>
          </li>

          <li>
            <strong>Refund Request Process</strong> – Refund requests must be submitted within
            <strong> 7 days</strong> of the transaction. <br />
            Send your request to:
            <br />
            <a href="mailto:support@rigworldjobs.com" className="text-blue-600 underline">
              support@rigworldjobs.com
            </a>
          </li>

          <li>
            <strong>Processing Time</strong> – Once approved, refunds are processed within
            <strong> 10–15 business days</strong> to the original payment method.
          </li>

          <li>
            <strong>Non-Refundable Services</strong> – Partially used subscriptions or completed
            premium access periods are <strong>not eligible</strong> for refunds.
          </li>
        </ol>

        <p className="text-gray-600 mt-8">
          For additional clarification, please reach out to:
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
