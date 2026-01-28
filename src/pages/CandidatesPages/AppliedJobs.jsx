import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthAPI } from "../../api/AuthAPI";

const AppliedJobs = () => {
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();
  const jobsPerPage = 6;

  const fetchAppliedJobs = async () => {
    try {
      const response = await AuthAPI.getappliedjob();
      if (response.data.success) {
        setAppliedJobs(response.data.data || []);
      }
    } catch (error) {
      console.error("Error fetching applied jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppliedJobs();
  }, []);

  const totalPages = Math.ceil(appliedJobs.length / jobsPerPage);
  const startIndex = (currentPage - 1) * jobsPerPage;
  const currentJobs = appliedJobs.slice(startIndex, startIndex + jobsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "applied":
        return "bg-gray-100 text-gray-700";
      case "shortlisted":
        return "bg-yellow-100 text-yellow-700";
      case "hired":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const handleCardClick = (jobId) => {
    navigate(`/jobsingle_v1/${jobId}`);
  };

  if (loading) {
    return (
      <div className="p-6 text-center">
        <p>Loading applied jobs...</p>
      </div>
    );
  }

  return (
    <div className="w-full flex justify-center px-4 sm:px-6 lg:px-8 py-6 overflow-x-hidden">
      <div className="w-full max-w-[380px] sm:max-w-2xl lg:max-w-6xl">
        <h1 className="text-2xl font-semibold mb-2 text-green-700">
          My Applied Jobs
        </h1>
        <p className="text-gray-500 mb-6">
          View and track the jobs you’ve applied for here.
        </p>

        {appliedJobs.length === 0 ? (
          <p className="text-gray-500">You haven’t applied to any jobs yet.</p>
        ) : (
          <>
            {/* grid responsive: 1 on mobile, 2 on tablet, 3 on desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentJobs.map((job) => (
                <div
                  key={job.id}
                  onClick={() => handleCardClick(job.id)}
                  className="border rounded-xl p-5 shadow-md hover:shadow-lg hover:scale-[1.02] transition-transform cursor-pointer bg-white w-full"
                >
                  {/* Header */}
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div className="min-w-0">
                      <h2 className="text-lg font-semibold text-green-700 break-words">
                        {job.title}
                      </h2>
                      <p className="text-sm text-gray-500 break-words">
                        {job.category_name || "N/A"}
                      </p>
                      <p className="text-sm text-gray-700 line-clamp-2 break-words">
                        {job.full_description}
                      </p>
                    </div>

                    <span
                      className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(
                        job.applied_status
                      )}`}
                    >
                      {job.applied_status}
                    </span>
                  </div>

                  {/* Job tags */}
                  <div className="mt-3 flex flex-wrap gap-2 text-sm text-gray-600">
                    {job.work_type && (
                      <span className="bg-gray-100 text-green-700 px-2 py-1 rounded-md text-xs">
                        {job.work_type}
                      </span>
                    )}
                    {job.job_type && (
                      <span className="bg-gray-50 text-green-600 px-2 py-1 rounded-md text-xs">
                        {job.job_type}
                      </span>
                    )}
                    {job.level && (
                      <span className="bg-gray-50 text-green-600 px-2 py-1 rounded-md text-xs">
                        {job.level}
                      </span>
                    )}
                  </div>

                  {/* Divider */}
                  <hr className="my-3 border-t border-gray-200" />

                  {/* Footer */}
                  <div className="mt-3 flex justify-between items-center text-sm text-gray-600 flex-wrap gap-2">
                    <p className="whitespace-nowrap">
                      {job.salary_min} - {job.salary_max} /{" "}
                      {job.salary_period}
                    </p>
                    <p className="text-xs text-gray-400">
                      {new Date(job.applied_date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-8 flex-wrap gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-3 py-1 border rounded-md disabled:opacity-50"
                >
                  Prev
                </button>

                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handlePageChange(index + 1)}
                    className={`px-3 py-1 border rounded-md text-sm ${
                      currentPage === index + 1
                        ? "bg-green-600 text-white"
                        : "bg-white"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 border rounded-md disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AppliedJobs;





