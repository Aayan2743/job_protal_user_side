import React from "react";
import Header4 from "../components/header/Header4";
import Footer from "../components/footer";

export default function ShippingPolicy() {
  return (
    <div>
    <Header4/>
    <div className="min-h-screen bg-gray-50 py-10 px-5">
     
      <div className="max-w-4xl mx-auto  rounded-xl  p-8 leading-relaxed mt-5">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Shipping Policy
        </h1>

        <p className="text-gray-600 mb-4">
          RigWorldJobs.com provides <strong>digital subscription services only</strong>. No physical products are shipped to users.
        </p>

        <ol className="list-decimal pl-6 space-y-4 text-gray-700">

          <li>
            <strong>Service Delivery</strong> – Digital services are activated immediately after successful
            payment and confirmation email.
          </li>

          <li>
            <strong>Access Issues</strong> – If you experience difficulty accessing your purchased services,
            please reach out to:
            <br />
            <a href="mailto:support@rigworldjobs.com" className="text-blue-600 underline">
              support@rigworldjobs.com
            </a>
          </li>

          <li>
            <strong>No Shipping Charges</strong> – Since no physical products are delivered, there are
            no applicable shipping fees or delivery timelines.
          </li>
        </ol>

        <p className="text-gray-600 mt-8">
          For any further assistance, contact us at:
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
