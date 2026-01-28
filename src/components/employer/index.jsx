import React from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";

// Small local Button in case your project Button differs
function Button({ title, onClick, className }) {
  return (
    <button
      onClick={onClick}
      className={
        "px-4 py-2 rounded-lg text-black font-semibold  transition transform hover:scale-[1.01] border-none outline-none" 
        
      }
    >
      {title }
    </button>
  );
}

Button.propTypes = {
  title: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  className: PropTypes.string,
};

export default function EmployerCardGrid({ data = [], className = "" }) {
  const navigate = useNavigate();

  // latest 9
  const recentEmployers = (data || [])
    .slice() // clone so original not mutated
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 9);

  const handleView = (id) => {
    if (!id) return;
    navigate(`/Employersingle_v1/${id}`);
  };

  return (
    <section className={className}>
      <div className="tf-container px-4 sm:px-6 lg:px-8">
        <div className="wd-employer max-w-7xl mx-auto">
          <div className="tf-title flex items-center justify-between mb-6">
            <div className="group-title">
              <h2 className="text-2xl font-extrabold text-gray-900">Top Employers</h2>
              <p className="text-sm text-gray-500">
                Showing companies based on reviews and recent job openings
              </p>
            </div>
            <Button title="All Employers →" onClick={() => navigate("/employers_v1")} />      </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentEmployers.map((emp) => (
              <article
                key={emp.id}
                className="relative bg-white rounded-xl shadow-md overflow-hidden cursor-pointer border border-gray-100 hover:shadow-lg transition"
                onClick={() => handleView(emp.id)}
              >
                {/* Image area */}
                <div className="relative h-44 sm:h-48 bg-gray-50">
                  <img
                    src={emp.image || "/fallback-card.png"}
                    alt={emp.company_name || "Company"}
                    className="w-full h-full object-cover"
                    onError={(e) => (e.target.src = "/fallback-card.png")}
                  />

                  {/* Bookmark icon top-right */}
                  
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-800 hover:text-green-600 truncate">
                        {emp.company_name || "Unknown Company"}
                      </h3>
                      <div className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                        
                        <span className="text-sm  text-black font-bold">Industry:</span>

                        <span className="text-sm text-gray-500">{emp.industry || "Design · Maintenance"}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-sm text-gray-500">companysize</div>
                      <div className="text-md text-gray-800">{emp.company_size||"-"}</div>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#6B7280" />
                      </svg>
                      <span>{emp.location || "London"}</span>
                    </div>

                    <div className="flex items-center gap-2 justify-end">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 1a11 11 0 1011 11A11.013 11.013 0 0012 1zm1 12.59V7h-2v6.59L17 17l1-1.72z" fill="#6B7280" />
                      </svg>
                      <span>{emp.email || "Sun-Fri 9:30 AM - 11 PM"}</span>
                    </div>
                  </div>

                  
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

EmployerCardGrid.propTypes = {
  data: PropTypes.array,
  className: PropTypes.string,
};