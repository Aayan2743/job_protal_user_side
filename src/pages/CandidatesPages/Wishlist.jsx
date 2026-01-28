

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthAPI } from "../../api/AuthAPI"; 

export default function Wishlist() {
  const navigate = useNavigate();
  const [wishlistJobs, setWishlistJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 6; 
  const fetchWishlistJobs = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const response = await AuthAPI.getliked();
      setWishlistJobs(response.data.data || []); 
    } catch (error) {
      console.error("Failed to load wishlist jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlistJobs();
  }, []);

  if (loading) {
    return <p className="text-center text-gray-500">Loading wishlist...</p>;
  }

  // ✅ Pagination calculations
  const totalPages = Math.ceil(wishlistJobs.length / jobsPerPage);
  const startIndex = (currentPage - 1) * jobsPerPage;
  const currentJobs = wishlistJobs.slice(startIndex, startIndex + jobsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="space-y-6 p-6">
      <h2 className="text-2xl font-semibold text-brand-teal">Your Wishlist ❤️</h2>

      {wishlistJobs.length > 0 ? (
        <>
          {/* ✅ Wishlist grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all p-6"
              >
                <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {job.title}
                </h3>
                 <p className="text-gray-500 text-sm mt-1">
                  {job.category_name}
                </p>
                <p className="text-gray-400 text-sm">
                  {job.location || job.work_type}
                </p>
                </div>
               

                
                 <p className="text-sm text-muted-foreground mt-3 line-clamp-2">
                  {job.full_description}
                </p>

                <p className="text-sm mt-2 font-medium text-foreground">
                  💰 {job.salary_min} - {job.salary_max} / {job.salary_period}
                </p>
                <button
                  onClick={() => navigate(`/jobsingle_v1/${job.id}`)}
                  className="mt-4 w-full py-2 bg-brand-teal text-white rounded-xl hover:bg-brand-teal-soft transition-all"
                >
                  View Job
                </button>
              </div>
            ))}
          </div>

          {/* ✅ Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center mt-8 space-x-2">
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
                  className={`px-3 py-1 border rounded-md ${
                    currentPage === index + 1
                      ? "bg-brand-teal text-white"
                      : "bg-background text-gray-700"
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
      ) : (
        <div className="text-center text-gray-500 text-lg mt-10">
          No jobs saved yet. ❤️
        </div>
      )}
    </div>
  );
}
