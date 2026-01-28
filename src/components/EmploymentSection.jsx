// src/components/EmploymentSection.jsx
import React from "react";
import { Plus, Pencil, Trash } from "lucide-react";

const SectionHeader = ({ title, actions }) => (
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between items-start gap-2">
    <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
    <div className="flex items-center gap-2">{actions}</div>
  </div>
);

export default function EmploymentSection({ employments, onAdd, onEdit, onDelete }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 shadow-sm w-full text-left">
      <SectionHeader
        title="Employment"
        actions={
          <button
            onClick={onAdd}
            className="flex items-center gap-2 px-3 py-1 bg-teal-600 text-white rounded text-sm"
          >
            <Plus size={14} /> Add
          </button>
        }
      />
      <div className="mt-4 space-y-3">
        {employments.length === 0 ? (
          <div className="text-sm text-slate-500">
            No employment history yet.
          </div>
        ) : (
          employments.map((emp) => (
            <div
              key={emp.id ?? emp._id}
              className="flex items-start justify-between border border-gray-100 rounded p-3"
            >
              <div>
                <div className="text-sm font-semibold">
                  Title:{" "}
                  <span className="font-medium text-slate-800">
                    {emp.job_title || emp.title || "—"}
                  </span>
                </div>
                <div className="text-sm">
                  Company:{" "}
                  <span className="font-medium">
                    {emp.company || "—"}
                  </span>
                </div>
                <div className="text-xs text-slate-500">
                  Period:{" "}
                  <span className="font-medium">
                    {emp.start_year && emp.start_month
                      ? `${String(emp.start_month).padStart(2, "0")}/${emp.start_year}`
                      : "—"}{" "}
                    —{" "}
                    {emp.is_current
                      ? "Present"
                      : emp.end_year && emp.end_month
                      ? `${String(emp.end_month).padStart(2, "0")}/${emp.end_year}`
                      : "—"}
                  </span>
                </div>
                <div className="mt-2 text-sm text-slate-600">
                  Description:{" "}
                  <span className="font-medium">
                    {emp.description || "—"}
                  </span>
                </div>
                <div className="mt-1 text-sm text-slate-600">
                  Salary:{" "}
                  <span className="font-medium">
                    {emp.previous_salary ?? "—"}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <button
                  onClick={() => onEdit(emp)}
                  className="p-2 rounded hover:bg-gray-100"
                >
                  <Pencil size={14} />
                </button>
                <button
                  onClick={() => onDelete(emp.id ?? emp._id)}
                  className="p-2 rounded hover:bg-gray-100 text-red-600"
                >
                  <Trash size={14} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
