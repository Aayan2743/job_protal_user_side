// src/components/SecuritySection.jsx
import React from "react";

const SectionHeader = ({ title, actions }) => (
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between items-start gap-2">
    <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
    <div className="flex items-center gap-2">{actions}</div>
  </div>
);

export default function SecuritySection({
  oldPassword,
  newPassword,
  confirmPassword,
  setOldPassword,
  setNewPassword,
  setConfirmPassword,
  changingPassword,
  onChangePassword,
}) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 shadow-sm w-full text-left">
      <SectionHeader
        title="Security"
        actions={<div className="text-sm text-slate-500">Change password</div>}
      />
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="text-xs text-slate-600 mb-1 block">Old password</label>
          <input
            type="password"
            placeholder="Old password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>
        <div>
          <label className="text-xs text-slate-600 mb-1 block">New password</label>
          <input
            type="password"
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>
        <div>
          <label className="text-xs text-slate-600 mb-1 block">
            Confirm password
          </label>
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>
      </div>
      <div className="flex justify-end gap-3 mt-4">
        <button
          onClick={() => {
            setOldPassword("");
            setNewPassword("");
            setConfirmPassword("");
          }}
          className="px-4 py-2 bg-gray-100 rounded"
        >
          Clear
        </button>
        <button
          onClick={onChangePassword}
          disabled={changingPassword}
          className="px-4 py-2 bg-teal-600 text-white rounded"
        >
          {changingPassword ? "Changing..." : "Change password"}
        </button>
      </div>
    </div>
  );
}
