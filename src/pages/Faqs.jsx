import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header4 from "../components/header/Header4";
import Footer from "../components/footer";
import Gotop from "../components/gotop";
import logo from "../assets/images/logo.png";

const faqs = [
  {
    question: "What is RigWorldJobs?",
    answer:
      "RigWorldJobs is a job platform dedicated to Oil & Gas, Offshore, Drilling, and Energy professionals. Job seekers can apply directly to global opportunities.",
  },
  {
    question: "Is creating an account free?",
    answer:
      "Yes. Creating a regular account is free. Premium features like Resume Boosting or Priority Job Visibility may require subscription.",
  },
  {
    question: "How do I apply for jobs?",
    answer:
      "Simply browse available jobs, click the job listing, and follow the application steps provided by the employer.",
  },
  {
    question: "How does the subscription work?",
    answer:
      "Subscription gives access to premium features like highlighted profile visibility and faster employer reach. Charges depend on plan duration.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Yes, you can cancel anytime. However, partially used subscription periods are non-refundable as per our Refund Policy.",
  },
  {
    question: "Who can I contact for support?",
    answer:
      "You can reach us anytime at support@rigworldjobs.com. Our team is available to assist you.",
  },
];

function Faqs() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      <Header4 />

      <section className="tf-section faq-page  mt-5  py-20">
        <div className="auto-container">
          <div className="sec-title text-center text-lg mb-4">
            <h2 className="fw-bold ">Frequently Asked Questions</h2>
            <p className="mt-2">
              Find answers to common questions about using RigWorldJobs
            </p>
          </div>

          <div className="faq-wrapper max-w-3xl mx-auto">
            {faqs.map((item, index) => (
              <div key={index} className="faq-item mb-2 border-b pb-3">
                <button
                  className="w-full text-left flex justify-between items-center py-3 text-lg font-medium px-2"
                  onClick={() => toggleFAQ(index)}
                >
                  {item.question}
                  <span className="ml-3 text-xl md-2">
                    {activeIndex === index ? "-" : "+"}
                  </span>
                </button>

                {activeIndex === index && (
                  <p className="text-gray-600 mt-1">{item.answer}</p>
                )}
              </div>
            ))}

            <div className="text-center mt-8">
              <Link to="/contactus" className="btn btn-primary rounded">
                Still Need Help? Contact Support
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <Gotop />
    </>
  );
}

export default Faqs;
