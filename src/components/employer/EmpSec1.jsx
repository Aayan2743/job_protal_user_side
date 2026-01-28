// src/components/employer/EmpSec1.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { Mail, MapPin, Users, List, Grid } from "lucide-react";
import SortBuy from "../dropdown/SortBuy";

function EmpSec1({ data = [], className = "" }) {
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const totalPages = Math.max(1, Math.ceil(data.length / itemsPerPage));

  useEffect(() => {
    setCurrentPage(1);
  }, [data]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = data.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const handleView = (id) => {
    navigate(`/Employersingle_v1/${id}`);
  };

  const findPageForItem = (id) => {
    const idx = data.findIndex((it) => String(it.id) === String(id));
    if (idx === -1) return 1;
    return Math.floor(idx / itemsPerPage) + 1;
  };

  // responsive flag: mobile = width < 640px (Tailwind 'sm')
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
    };
    // initial set (in case SSR -> client hydration)
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // If mobile: render grid-only (no Tabs)
  if (isMobile) {
    return (
      <section className={`inner-employer-section ${className}`}>
        <div className="tf-container">
          <div className="row">
            <div className="wd-meta-select-job">
              <div className="wd-findjob-filer">
                <div className="group-select-display">
                  <p className="nofi-job px-2">
                    <span>{data.length}</span> employers found
                  </p>
                </div>
                <SortBuy />
              </div>
            </div>

            {/* GRID VIEW (mobile-only) */}
            <div className="content-tab">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentData.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all overflow-hidden cursor-pointer border border-gray-100"
                    onClick={() => handleView(item.id)}
                  >
                    {/* Top Image */}
                    <div className="h-48 w-full bg-gray-100 overflow-hidden">
                      <img
                        src={item.image || "/fallback-logo.png"}
                        alt={item.company_name}
                        className="w-full h-full object-cover"
                        onError={(e) => (e.target.src = "/fallback-logo.png")}
                      />
                    </div>

                    {/* Card Body */}
                    <div className="p-4 flex flex-col gap-2">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold text-gray-900 truncate">
                          {item.company_name}
                        </h3>
                        <div className="text-right">
                          <div className="text-sm text-gray-500">companysize</div>
                          <div className="text-xl font-bold text-gray-800">{item.company_size || "-"}</div>
                        </div>
                      </div>

                      <div className="flex items-center text-sm text-gray-600 gap-2">
                        <span className="mx-1 text-black-400 font-bold">Industry:</span>
                        <span>{item.industry || "IT"}</span>
                      </div>

                      <div className="flex justify-between items-center mt-2 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <i className="icon-map-pin"></i>
                          <span>{item.location || "Bangalore"}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <i className="icon-clock"></i>
                          <span>{item.email || "Sun–Fri 9:30 AM – 11 PM"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* PAGINATION */}
              {totalPages > 1 && (
                <ul className="pagination-job padding flex justify-center items-center gap-2 mt-8">
                  <li>
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className={`px-4 py-2 text-lg rounded-lg border transition-all duration-200 ${
                        currentPage === 1
                          ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                          : "bg-white text-gray-700 hover:bg-blue-600 hover:text-white"
                      }`}
                    >
                      <i className="icon-keyboard_arrow_left" />
                    </button>
                  </li>

                  {Array.from({ length: totalPages }, (_, index) => (
                    <li key={index + 1}>
                      <button
                        onClick={() => handlePageChange(index + 1)}
                        className={`w-10 h-10 text-lg font-medium rounded-full border transition-all duration-200 ${
                          currentPage === index + 1 ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700 hover:bg-blue-100"
                        }`}
                      >
                        {index + 1}
                      </button>
                    </li>
                  ))}

                  <li>
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className={`px-4 py-2 text-lg rounded-lg border transition-all duration-200 ${
                        currentPage === totalPages ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-white text-gray-700 hover:bg-blue-600 hover:text-white"
                      }`}
                    >
                      <i className="icon-keyboard_arrow_right" />
                    </button>
                  </li>
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Non-mobile: original Tabs + grid/list panels
  return (
    <section className={`inner-employer-section ${className}`}>
      <div className="tf-container">
        <div className="row">
          <Tabs className="col-lg-12 tf-tab">
            <div className="wd-meta-select-job">
              <div className="wd-findjob-filer">
                <div className="group-select-display">
                  <TabList className="flex gap-3 bg-white p-2 rounded-lg shadow-sm border border-gray-200">
                    <Tab
                      aria-label="Grid view"
                      title="Grid view"
                      className="px-4 py-2 rounded-md text-gray-600 border border-gray-200 hover:bg-gray-100 hover:text-gray-800 transition-all duration-200 flex items-center justify-center"
                      selectedClassName="!bg-cyan-600 !text-white !border-cyan-600 shadow-md"
                    >
                      <Grid className="w-5 h-5" />
                    </Tab>

                    <Tab
                      aria-label="List view"
                      title="List view"
                      className="px-4 py-2 rounded-md text-gray-600 border border-gray-200 hover:bg-gray-100 hover:text-gray-800 transition-all duration-200 flex items-center justify-center"
                      selectedClassName="!bg-cyan-600 !text-white !border-cyan-600 shadow-md"
                    >
                      <List className="w-5 h-5" />
                    </Tab>
                  </TabList>

                  <p className="nofi-job px-2">
                    <span>{data.length}</span> employers found
                  </p>
                </div>
                <SortBuy />
              </div>
            </div>

            <div className="content-tab">
              {/* GRID VIEW */}
              <TabPanel className="inner">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {currentData.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all overflow-hidden cursor-pointer border border-gray-100"
                      onClick={() => handleView(item.id)}
                    >
                      <div className="h-48 w-full bg-gray-100 overflow-hidden">
                        <img
                          src={item.image || "/fallback-logo.png"}
                          alt={item.company_name}
                          className="w-full h-full object-cover"
                          onError={(e) => (e.target.src = "/fallback-logo.png")}
                        />
                      </div>

                      <div className="p-4 flex flex-col gap-2">
                        <div className="flex justify-between items-center">
                          <h3 className="text-lg font-semibold text-gray-900 truncate">
                            {item.company_name}
                          </h3>
                          <div className="text-right">
                            <div className="text-sm text-gray-500">companysize</div>
                            <div className="text-xl font-bold text-gray-800">{item.company_size || "-"}</div>
                          </div>
                        </div>

                        <div className="flex items-center text-sm text-gray-600 gap-2">
                          <span className="mx-1 text-black-400 font-bold">Industry:</span>
                          <span>{item.industry || "IT"}</span>
                        </div>

                        <div className="flex justify-between items-center mt-2 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <i className="icon-map-pin"></i>
                            <span>{item.location || "Bangalore"}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <i className="icon-clock"></i>
                            <span>{item.email || "Sun–Fri 9:30 AM – 11 PM"}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {totalPages > 1 && (
                  <ul className="pagination-job padding flex justify-center items-center gap-2 mt-8">
                    <li>
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`px-4 py-2 text-lg rounded-lg border transition-all duration-200 ${
                          currentPage === 1
                            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                            : "bg-white text-gray-700 hover:bg-blue-600 hover:text-white"
                        }`}
                      >
                        <i className="icon-keyboard_arrow_left"></i>
                      </button>
                    </li>

                    {Array.from({ length: totalPages }, (_, index) => (
                      <li key={index + 1}>
                        <button
                          onClick={() => handlePageChange(index + 1)}
                          className={`w-10 h-10 text-lg font-medium rounded-full border transition-all duration-200 ${
                            currentPage === index + 1 ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700 hover:bg-blue-100"
                          }`}
                        >
                          {index + 1}
                        </button>
                      </li>
                    ))}

                    <li>
                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className={`px-4 py-2 text-lg rounded-lg border transition-all duration-200 ${
                          currentPage === totalPages
                            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                            : "bg-white text-gray-700 hover:bg-blue-600 hover:text-white"
                        }`}
                      >
                        <i className="icon-keyboard_arrow_right"></i>
                      </button>
                    </li>
                  </ul>
                )}
              </TabPanel>

              {/* LIST VIEW */}
              <TabPanel className="inner">
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {currentData.map((item) => (
                    <div key={item.id} className="list-card" style={{ border: "1px solid #d9e1ec", borderRadius: "10px", padding: "16px", display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "#fff" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "16px", flex: 1 }}>
                        <img src={item.image} alt={item.company_name} style={{ width: "60px", height: "60px", borderRadius: "50%", objectFit: "cover" }} />
                        <div>
                          <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "600" }}>
                            <Link to={`/Employersingle_v1/${item.id}`}>{item.company_name}</Link>
                          </h3>
                          <p style={{ color: "#00A651", fontSize: "14px" }}>{item.industry || "—"}</p>
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "30px", flex: 1.5, color: "#555" }}>
                        <p style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <MapPin size={16} /> {item.location || "—"}
                        </p>
                        <p style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <Users size={16} /> {item.company_size || "—"}
                        </p>
                        <p style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <Mail size={16} /> {item.email || "—"}
                        </p>
                      </div>

                      <div style={{ flex: 0.5, textAlign: "right" }}>
                        <button onClick={() => handleView(item.id)} style={{ backgroundColor: "#007bff", color: "#fff", padding: "6px 18px", borderRadius: "6px", border: "none", cursor: "pointer" }}>
                          View
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {totalPages > 1 && (
                  <ul className="pagination-job padding flex justify-center items-center gap-2 mt-6">
                    <li>
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`px-4 py-2 text-lg rounded-lg border transition-all duration-200 ${
                          currentPage === 1 ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-white text-gray-700 hover:bg-blue-600 hover:text-white"
                        }`}
                      >
                        <i className="icon-keyboard_arrow_left"></i>
                      </button>
                    </li>

                    {Array.from({ length: totalPages }, (_, index) => (
                      <li key={index + 1}>
                        <button
                          onClick={() => handlePageChange(index + 1)}
                          className={`w-10 h-10 text-lg font-medium rounded-full border transition-all duration-200 ${
                            currentPage === index + 1 ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700 hover:bg-blue-100"
                          }`}
                        >
                          {index + 1}
                        </button>
                      </li>
                    ))}

                    <li>
                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className={`px-4 py-2 text-lg rounded-lg border transition-all duration-200 ${
                          currentPage === totalPages ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-white text-gray-700 hover:bg-blue-600 hover:text-white"
                        }`}
                      >
                        <i className="icon-keyboard_arrow_right"></i>
                      </button>
                    </li>
                  </ul>
                )}
              </TabPanel>
            </div>
          </Tabs>
        </div>
      </div>
    </section>
  );
}

export default EmpSec1;
