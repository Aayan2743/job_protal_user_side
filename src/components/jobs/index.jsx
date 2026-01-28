
// import React, { useState } from "react";
// import PropTypes from "prop-types";
// import { Link } from "react-router-dom";
// import { AuthAPI } from "../../api/AuthAPI";
// import { Wrench, MapPin, Briefcase } from "lucide-react"; // 👈 ICONS IMPORT
// import Button2 from "../button/Button2";

// Jobs.propTypes = {
//   data: PropTypes.array.isRequired,
//   setData: PropTypes.func.isRequired,
//   className: PropTypes.string,
// };

// function Jobs({ data, setData, className }) {
//   const handleWishlistToggle = async (jobId) => {
//     try {
//       const response = await AuthAPI.updateelike({ job_id: jobId });
//       if (response.status === 200) {
//         const updated = data.map((job) =>
//           job.id === jobId
//             ? { ...job, wishlist_status: !job.wishlist_status }
//             : job
//         );
//         setData(updated);
//       }
//     } catch (error) {
//       console.log("Wishlist update failed:", error);
//     }
//   };

//   return (
//     <section className={`py-10 ${className}`}>
//       <div className="max-w-7xl mx-auto px-4">

//         <div className="text-center mb-10">
//           <h2 className="text-3xl font-bold text-gray-900">
//             Latest <span className="text-blue-600">Featured</span> Jobs
//           </h2>
//           <p className="text-gray-500 mt-2">
//             To choose your trending job dream & make your future bright.
//           </p>
//         </div>

//         {/* ✅ Make whole card clickable */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {data.slice(0, 9).map((job) => (
//             <Link key={job.id} to={`/jobsingle_v1/${job.id}`}>
//               <div className="bg-white rounded-2xl shadow hover:shadow-xl transition p-5 relative cursor-pointer">

//                 <div className="rounded-xl overflow-hidden mb-4">
//                   <img
//                     src={job.company_logo || job.user_image}
//                     alt={job.title}
//                     className="w-full h-40 object-cover"
//                   />
//                 </div>

//                 <div className="flex items-center mb-3">
//                   <img
//                     src={job.company_logo || job.user_image}
//                     alt="logo"
//                     className="w-10 h-10 rounded-full mr-3 border"
//                   />
//                   <div>
//                     <h3 className="text-lg font-semibold text-gray-800">
//                       {job.title}
//                     </h3>
//                     <p className="text-sm text-gray-500">{job.category_name}</p>
//                   </div>
//                 </div>

//                 <ul className="text-sm text-gray-600 space-y-1 mb-4">
//                   <li>💰 Salary: 
//                     <span className="font-semibold text-gray-800">
//                       {" "}{job.salary_min} - {job.salary_max} / {job.salary_period}
//                     </span>
//                   </li>

//                   <li>🧠 Experience: 
//                     <span className="font-semibold"> {job.level}</span>
//                   </li>

//                   {/* ✅ Skills with ICON */}
//                   <li className="flex items-center gap-2"> 
//                     <Wrench size={16} className="text-gray-700" />Skiils Required
//                     <span className="font-semibold">{job.skills_tools}</span>
//                   </li>

//                   <p className="text-gray-400 text-xs mt-3">
//                     Deadline: {new Date(job.application_deadline).toLocaleDateString()}
//                   </p>
//                 </ul>

//                <div className="flex items-center justify-between mt-3">

//       <span
//         className={`px-3 py-1 text-xs font-medium rounded-full ${
//           job.job_type === "Full Time"
//             ? "bg-yellow-100 text-yellow-800"
//             : "bg-purple-100 text-purple-700"
//         }`}
//       >
//         {job.job_type}
//       </span>

//       {/* ✅ Apply Now button - stops card click */}
//       <button
//         onClick={(e) => {
//           e.stopPropagation(); // prevent card navigation
//           window.location.href = `/jobsingle_v1/${job.id}`;
//         }}
//         className="text-teal-500 font-medium hover:underline border-none bg-transparent outline-none
// "
//       >
//         Apply Now →
//       </button>

//     </div>



//               </div>
//             </Link>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Jobs;







import React from "react";
import PropTypes from "prop-types";
import { Link, useNavigate } from "react-router-dom";
import { AuthAPI } from "../../api/AuthAPI";
import { Wrench } from "lucide-react";

Jobs.propTypes = {
  data: PropTypes.array.isRequired,
  setData: PropTypes.func.isRequired,
  className: PropTypes.string,
};

function Jobs({ data, setData, className }) {
  const navigate = useNavigate();

  const handleWishlistToggle = async (jobId) => {
    try {
      const response = await AuthAPI.updateelike({ job_id: jobId });
      if (response.status === 200) {
        const updated = data.map((job) =>
          job.id === jobId
            ? { ...job, wishlist_status: !job.wishlist_status }
            : job
        );
        setData(updated);
      }
    } catch (error) {
      console.log("Wishlist update failed:", error);
    }
  };

  return (
    <section className={`py-10 ${className}`}>
      <div className="max-w-7xl mx-auto px-4">

        {/* ====== HEADER SECTION ====== */}
        <div className="relative text-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Latest <span className="text-blue-600">Featured</span> Jobs
            </h2>
            <p className="text-gray-500 mt-2">
              To choose your trending job dream & make your future bright.
            </p>
          </div>

          {/* SEE ALL JOBS - top-right */}
          <button
            onClick={() => navigate("/joblist_v1")}
            className="absolute right-0 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-800 hover:text-blue-600 bg-transparent border-none outline-none flex items-center gap-1 transition-colors"
          >
            See all jobs <span className="text-blue-600">→</span>
          </button>
        </div>

        {/* ====== JOB CARDS GRID ====== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.slice(0, 9).map((job) => (
            <Link key={job.id} to={`/jobsingle_v1/${job.id}`}>
              <div className="bg-white rounded-2xl shadow hover:shadow-xl transition p-5 relative cursor-pointer">

                {/* Image */}
                <div className="rounded-xl overflow-hidden mb-4">
                  <img
                    src={job.company_logo || job.user_image}
                    alt={job.title}
                    className="w-full h-40 object-cover"
                  />
                </div>

                {/* Title + Company */}
                <div className="flex items-center mb-3">
                  <img
                    src={job.company_logo || job.user_image}
                    alt="logo"
                    className="w-10 h-10 rounded-full mr-3 border"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {job.title}
                    </h3>
                    <p className="text-sm text-gray-500">{job.category_name}</p>
                  </div>
                </div>

                {/* Job Details */}
                <ul className="text-sm xt-gray-600 space-y-1 mb-4">
                  <li>
                    💰 Salary:{" "}
                    <span className="font-semibold text-gray-800">
                      {job.salary_min} - {job.salary_max} / {job.salary_period}
                    </span>
                  </li>
                  <li>
                    🧠 Experience:{" "}
                    <span className="font-semibold">{job.level}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Wrench size={16} className="text-gray-700" />
                    <span>Skills Required:</span>
                    <span className="font-semibold">{job.skills_tools}</span>
                  </li>
                  <p className="text-gray-400 text-xs mt-3">
                    Deadline:{" "}
                    {new Date(job.application_deadline).toLocaleDateString()}
                  </p>
                </ul>

                {/* Footer */}
                <div className="flex items-center justify-between mt-3">
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${
                      job.job_type === "Full Time"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-purple-100 text-purple-700"
                    }`}
                  >
                    {job.job_type}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      navigate(`/jobsingle_v1/${job.id}`);
                    }}
                    className="text-teal-500 font-medium hover:underline bg-transparent border-none outline-none"
                  >
                    Apply Now →
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Jobs;
