// src/components/EducationSection.jsx
import React from "react";
import { Plus, Pencil, Trash } from "lucide-react";

const SectionHeader = ({ title, actions }) => (
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between items-start gap-2">
    <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
    <div className="flex items-center gap-2">{actions}</div>
  </div>
);

export default function EducationSection({ educations, onAdd, onEdit, onDelete }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 shadow-sm w-full text-left">
      <SectionHeader
        title="Education"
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
        {educations.length === 0 ? (
          <div className="text-sm text-slate-500">No education added yet.</div>
        ) : (
          educations.map((edu) => (
            <div
              key={edu.id ?? edu._id}
              className="flex items-start justify-between border border-gray-100 rounded p-3"
            >
              <div>
                <div className="text-sm font-semibold">
                  Course:{" "}
                  <span className="font-medium text-slate-800">
                    {edu.course || "—"}
                  </span>
                </div>
                <div className="text-sm">
                  Institution:{" "}
                  <span className="font-medium">
                    {edu.institution || "—"}
                  </span>
                </div>
                <div className="text-xs text-slate-500">
                  Period:{" "}
                  <span className="font-medium">
                    {edu.start_year ? `${edu.start_year}` : "—"} —{" "}
                    {edu.end_year ? `${edu.end_year}` : "—"}
                  </span>
                </div>
                <div className="mt-2 text-sm text-slate-600">
                  Specialization:{" "}
                  <span className="font-medium">
                    {edu.specialization || "—"}
                  </span>
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  Marks / CGPA:{" "}
                  <span className="font-medium">
                    {edu.marks || "—"}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <button
                  onClick={() => onEdit(edu)}
                  className="p-2 rounded hover:bg-gray-100"
                >
                  <Pencil size={14} />
                </button>
                <button
                  onClick={() => onDelete(edu.id ?? edu._id)}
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
