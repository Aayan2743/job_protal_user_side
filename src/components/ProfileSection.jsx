// src/components/ProfileSection.jsx
import React from "react";
import { User2, Pencil } from "lucide-react";

export default function ProfileSection({ imagePreview, profile, onEditPersonal }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 shadow-sm w-full text-left flex flex-col sm:flex-row sm:items-center sm:justify-between items-start gap-5">
      <div className="w-28 h-28 rounded-full bg-gradient-to-br from-teal-100 to-cyan-50 border border-teal-200 overflow-hidden flex-shrink-0 flex items-center justify-center">
        {imagePreview ? (
          <img src={imagePreview} alt="avatar" className="w-full h-full object-cover" />
        ) : profile.image ? (
          <img src={profile.image} alt="avatar" className="w-full h-full object-cover" />
        ) : (
          <User2 size={44} className="text-teal-600" />
        )}
      </div>

      <div className="flex-1 min-w-0 sm:ml-4">
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-2xl font-semibold text-slate-800">
            {profile.name || "Your name"}
          </h1>
          <button
            onClick={onEditPersonal}
            className="p-1 rounded bg-gray-100"
          >
            <Pencil size={16} />
          </button>
        </div>

        <div className="text-sm text-slate-600 mt-1">
          Location:{" "}
          <span className="font-medium">{profile.location || "—"}</span>
        </div>
        <div className="text-sm text-slate-600 mt-3 whitespace-pre-wrap font-bold">
          About:{" "}
          <span className="font-medium">
            {profile.about_me || "A short professional summary..."}
          </span>
        </div>
      </div>

      <div>
        <div className="text-sm text-slate-600 mt-3 whitespace-pre-wrap font-bold">
          Notice Period:{" "}
          <span className="font-medium">{profile.notice_period || ""}</span>
        </div>

        <div className="text-sm text-slate-600 mt-3 whitespace-pre-wrap font-bold">
          Age: <span className="font-medium">{profile.age || ""}</span>
        </div>

        <div className="text-sm text-slate-600 mt-3 whitespace-pre-wrap font-bold">
          Gender:{" "}
          <span className="font-medium">{profile.gender || ""}</span>
        </div>

        <div className="text-sm text-slate-600 mt-3 whitespace-pre-wrap font-bold">
          Expected Salary:{" "}
          <span className="font-medium">
            {profile.expected_salary || ""}
          </span>
        </div>
      </div>
    </div>
  );
}
