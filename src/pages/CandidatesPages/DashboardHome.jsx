import React, { useEffect, useState } from "react";
import { Briefcase, Bookmark, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AuthAPI } from "../../api/AuthAPI";

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_applied_jobs: 0,
    total_wishlist_jobs: 0,
  });
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const [resDashboard, resUser] = await Promise.all([
          AuthAPI.dashboard(),
          AuthAPI.getMyDetails(),
        ]);

        if (resDashboard?.data?.success) {
          setStats(resDashboard.data.data.counts || {});
          setAppliedJobs(resDashboard.data.data.recent_applied_jobs || []);
        }

        if (resUser?.data?.success) {
          setUser(resUser.data.data);
        }
      } catch (err) {
        console.error("Error fetching dashboard:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const statusColor = {
    shortlisted: "bg-yellow-100 text-yellow-700",
    viewed: "bg-purple-100 text-purple-700",
    canceled: "bg-red-100 text-red-700",
    open: "bg-green-100 text-green-700",
  };

  const statCards = [
    {
      icon: <Briefcase className="text-cyan-600 w-7 h-7" />,
      title: "Total Applied Jobs",
      value: stats.total_applied_jobs || 0,
      route: "/candidate-dashboard/applied-jobs",
      bg: "from-cyan-100 to-cyan-50",
    },
    {
      icon: <Bookmark className="text-blue-600 w-7 h-7" />,
      title: "Saved Jobs",
      value: stats.total_wishlist_jobs || 0,
      route: "/candidate-dashboard/wishlist",
      bg: "from-blue-100 to-blue-50",
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-10 max-w-7xl mx-auto bg-gray-50 min-h-screen">
      {/* Profile Section */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-10">
        <img
          src={user?.image || "https://i.pravatar.cc/100?img=12"}
          alt="Profile"
          className="w-24 h-24 rounded-full object-cover shadow-md border border-gray-200"
        />
        <div className="text-center sm:text-left">
          <p className="text-gray-600 text-base sm:text-lg">Welcome back 👋</p>
          <h1 className="text-3xl font-bold text-gray-900 mt-1">
            <span className="text-cyan-600">{user?.name?.toUpperCase() || "USER"}</span>{" "}
            {user?.last_name || ""}
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Here’s an overview of your job activity
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
        {statCards.map((stat, idx) => (
          <div
            key={idx}
            onClick={() => navigate(stat.route)}
            className={`bg-gradient-to-br ${stat.bg} rounded-xl shadow-sm p-6 flex items-center justify-between border border-transparent hover:border-cyan-500 hover:shadow-lg transition-all cursor-pointer`}
          >
            <div className="flex flex-col justify-center">
              <p className="text-gray-700 text-sm sm:text-base font-medium">{stat.title}</p>
              <p className="text-3xl font-extrabold text-gray-900 mt-2">{stat.value}</p>
            </div>
            <div className="bg-white p-3 rounded-xl shadow-inner">{stat.icon}</div>
          </div>
        ))}
      </div>

      {/* Applied Jobs Section */}
      <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
        <div className="bg-cyan-600 text-white px-5 py-3 rounded-lg mb-6 font-semibold text-lg flex justify-between items-center">
          <span>Recent Applied Jobs</span>
          {loading && <Loader2 className="animate-spin w-5 h-5 text-white" />}
        </div>

        {appliedJobs.length === 0 ? (
          <p className="text-center text-gray-500 py-10">No jobs applied yet.</p>
        ) : (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 gap-5
                        mx-auto w-full max-w-[360px] sm:max-w-none"
          >
            {appliedJobs.map((job, idx) => (
              <div
                key={idx}
                className="p-5 border border-gray-200 rounded-xl shadow-sm hover:shadow-md bg-gray-50 hover:bg-white transition flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-semibold text-gray-900 text-base sm:text-lg">
                    {job.job_title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Applied {job.appliedAgo}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-500">
                    Applied On: {new Date(job.appliedAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="mt-4 flex justify-between items-center">
                  <span
                    className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full
                      ${statusColor[job.application_status] || "bg-gray-100 text-gray-700"}`}
                  >
                    {job.application_status}
                  </span>

                  <span
                    className={`text-xs sm:text-sm font-semibold uppercase tracking-wide ${
                      job.job_status === "open" ? "text-green-600" : "text-gray-400"
                    }`}
                  >
                    {job.job_status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
