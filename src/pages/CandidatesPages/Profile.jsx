// src/components/ProfileNaukriWithAPI.jsx
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  User2,
  Upload,
  Pencil,
  Trash,
  Plus,
  X,
  Download,
  Check,
} from "lucide-react";
import { AuthAPI } from "../../api/AuthAPI";

const Card = ({ children, className = "" }) => (
  <div
    className={`bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 shadow-sm w-full text-left ${className}`}
  >
    {children}
  </div>
);

function Modal({ open, title, onClose, children, footer }) {
  if (!open) return null;

  const modal = (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-3 sm:px-6 overflow-y-auto"
      aria-modal="true"
      role="dialog"
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* modal panel */}
      <div
        className="relative z-50 w-full max-w-4xl sm:max-w-4xl bg-white rounded-2xl border border-gray-100 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxHeight: "calc(100vh - 3rem)",
          maxWidth: 960 /* fallback in px */,
        }}
      >
        {/* header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-lg font-semibold text-slate-700">{title}</h3>
          <button
            onClick={onClose}
            className="p-2 rounded hover:bg-gray-100"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* content */}
        <div
          className="p-8 overflow-auto"
          style={{ maxHeight: "calc(100vh - 7.5rem)" }}
        >
          {children}
        </div>

        {footer && (
          <div className="p-4 border-t bg-gray-50 flex justify-end gap-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  return typeof document !== "undefined"
    ? createPortal(modal, document.body)
    : modal;
}

const SectionHeader = ({ title, actions }) => (
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between items-start gap-2">
    <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
    <div className="flex items-center gap-2">{actions}</div>
  </div>
);

const Row = ({ children, className = "", ...rest }) => (
  <div className={`mb-3 ${className}`} {...rest}>
    {children}
  </div>
);

export default function ProfileNaukri() {
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    about_me: "",
    image: "",
    resume: "",
    skills: [],
    // added fields
    notice_period: "",
    age: "",
    gender: "",
    expected_salary: "", // ✅ NEW FIELD
    previous_salary: "", // ✅ NEW FIELD (profile-level)
  });

  const [employments, setEmployments] = useState([]);
  const [educations, setEducations] = useState([]);
  const [projects, setProjects] = useState([]);
  const [languages, setLanguages] = useState([]);

  const [resumeUpdatedAt, setResumeUpdatedAt] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [editing, setEditing] = useState(null);

  const [imagePreview, setImagePreview] = useState(null);
  const imageFileRef = useRef(null);
  const resumeFileRef = useRef(null);
  const [resumePreviewUrl, setResumePreviewUrl] = useState(null);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Keep the old skillsEditorValue for backward compatibility
  const [skillsEditorValue, setSkillsEditorValue] = useState("");

  /* NEW: skills multi-select state */
  const [skillsSelected, setSkillsSelected] = useState([]);
  const [customSkillInput, setCustomSkillInput] = useState("");
  const [commonSkills, setCommonSkills] = useState([]);
  const [skillsSaving, setSkillsSaving] = useState(false);

  /* NEW: languages suggestions fetched from API */
  const [commonLanguages, setCommonLanguages] = useState([]);

  /* New: notifications for modal */
  const [modalNotification, setModalNotification] = useState({
    type: "",
    message: "",
  });

  /* New: remove image flag */
  const [removeImage, setRemoveImage] = useState(false);

  /* New: personal field inline validation errors */
  const [personalErrors, setPersonalErrors] = useState({
    phone: "",
    age: "",
  });

  const genTempId = () =>
    `temp-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

  /* ---------------------------
     Initial load
  --------------------------- */
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const res = await AuthAPI.getMyDetails();
        const data = res?.data?.data ?? res?.data ?? {};
        if (!mounted) return;
        setProfile((prev) => ({
          ...prev,
          name: data.name ?? prev.name,
          email: data.email ?? prev.email,
          phone: data.phone ?? prev.phone,
          location: data.location ?? prev.location,
          about_me: data.about_me ?? data.aboutMe ?? prev.about_me,
          image: data.image ?? prev.image,
          resume: data.resume ?? prev.resume,
          skills: Array.isArray(data.skills)
            ? data.skills
            : data.skills
            ? String(data.skills)
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)
            : prev.skills,
          notice_period:
            data.notice_period ??
            data.noticePeriod ??
            prev.notice_period ??
            "",
          age: data.age ?? prev.age ?? "",
          gender: data.gender ?? data.gendet ?? prev.gender ?? "",
          expected_salary:
            data.expected_salary ??
            data.expectedSalary ??
            prev.expected_salary ??
            "",
          previous_salary: // ✅ map from API
            data.previous_salary ??
            data.previousSalary ??
            prev.previous_salary ??
            "",
        }));

        setEmployments(
          Array.isArray(data.experiences)
            ? data.experiences
            : Array.isArray(data.employments)
            ? data.employments
            : []
        );
        setEducations(Array.isArray(data.educations) ? data.educations : []);
        setProjects(Array.isArray(data.projects) ? data.projects : []);
        setLanguages(Array.isArray(data.languages) ? data.languages : []);
        if (data.image) setImagePreview(data.image);
        if (data.resume && typeof data.resume === "string") {
          if (
            data.resume.startsWith("http") ||
            data.resume.endsWith(".pdf")
          )
            setResumePreviewUrl(data.resume);
          else setResumePreviewUrl(null);
        }
        const ts =
          data.resume_updated_at ??
          data.resumeUpdatedAt ??
          data.updated_at ??
          data.updatedAt ??
          null;
        if (ts) setResumeUpdatedAt(ts);

        const skillsArray = Array.isArray(data.skills)
          ? data.skills
          : data.skills
          ? String(data.skills)
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [];
        setSkillsEditorValue(skillsArray.join("\n"));
        setSkillsSelected(skillsArray.slice());
      } catch (err) {
        console.error("Failed to load profile", err);
      } finally {
        setLoading(false);
      }
    })();

    // common skills
    (async () => {
      try {
        const res = await AuthAPI.getskills?.();
        const data = res?.data?.data ?? res?.data ?? res;
        if (Array.isArray(data)) {
          const names = data
            .map((item) => {
              if (!item) return null;
              if (typeof item === "string") return item;
              if (item.name) return item.name;
              if (item.skill) return item.skill;
              if (item.title) return item.title;
              return null;
            })
            .filter(Boolean);
          if (names.length > 0) setCommonSkills(names);
        }
      } catch (err) {
        // ignore
      }
    })();

    // common languages
    (async () => {
      try {
        const res = await AuthAPI.getlan?.();
        const data = res?.data?.data ?? res?.data ?? res;
        if (Array.isArray(data)) {
          const names = data
            .map((item) => {
              if (!item) return null;
              if (typeof item === "string") return item;
              if (item.name) return item.name;
              if (item.language) return item.language;
              if (item.title) return item.title;
              return null;
            })
            .filter(Boolean);
          if (names.length > 0) setCommonLanguages(names);
        }
      } catch (err) {
        console.error("Failed to load common languages", err);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  /* ---------------------------
     File helpers
  --------------------------- */
  const handleImageFile = (file) => {
    if (!file) return;
    if (imagePreview && imagePreview.startsWith("blob:"))
      try {
        URL.revokeObjectURL(imagePreview);
      } catch {}
    const blobUrl = URL.createObjectURL(file);
    imageFileRef.current = file;
    setImagePreview(blobUrl);
    setProfile((p) => ({ ...p, image: blobUrl }));
    setRemoveImage(false);
  };

  const handleResumeFile = (file) => {
    if (!file) return;
    if (resumePreviewUrl && resumePreviewUrl.startsWith("blob:"))
      try {
        URL.revokeObjectURL(resumePreviewUrl);
      } catch {}
    resumeFileRef.current = file;
    const blobUrl = URL.createObjectURL(file);
    setResumePreviewUrl(blobUrl);
    setProfile((p) => ({ ...p, resume: file.name }));
    setResumeUpdatedAt(new Date().toISOString());
  };

  const downloadResume = async () => {
    if (!profile.resume && !resumePreviewUrl) return;
    if (resumePreviewUrl && resumePreviewUrl.startsWith("blob:")) {
      const a = document.createElement("a");
      a.href = resumePreviewUrl;
      a.download = profile.resume || "resume.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    if (
      resumePreviewUrl &&
      (resumePreviewUrl.startsWith("http") ||
        resumePreviewUrl.startsWith("/"))
    ) {
      try {
        const resp = await fetch(resumePreviewUrl, {
          credentials: "include",
        });
        if (!resp.ok) throw new Error("Failed to fetch resume");
        const blob = await resp.blob();
        let filename =
          profile.resume ||
          resumePreviewUrl.split("/").pop().split("?")[0] ||
          "resume.pdf";
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        try {
          URL.revokeObjectURL(url);
        } catch {}
      } catch (err) {
        console.error("Download failed", err);
        window.open(resumePreviewUrl, "_blank");
      }
      return;
    }
    if (profile.resume) {
      const tryUrl = profile.resume.startsWith("http")
        ? profile.resume
        : `/${profile.resume}`;
      window.open(tryUrl, "_blank");
      return;
    }
  };

  /* ---------------------------
     Validation helpers
  --------------------------- */
  const validateAge = (val) => {
    if (val === "" || val === null || val === undefined) return { ok: true };
    const s = String(val).trim();
    if (!/^\d{1,4}$/.test(s))
      return { ok: false, message: "Age must be numeric (up to 4 digits)." };
    const n = parseInt(s, 10);
    if (Number.isNaN(n)) return { ok: false, message: "Age must be an integer." };
    if (n <= 0) return { ok: false, message: "Age must be a positive integer." };
    if (n > 150) return { ok: false, message: "Age seems too large." };
    return { ok: true };
  };

  const validatePhone = (val) => {
    if (!val) return { ok: true };
    const s = String(val).trim();
    const digitsOnly = s.replace(/\D/g, "");
    if (!/^\d{10}$/.test(digitsOnly))
      return {
        ok: false,
        message: "Phone must contain exactly 10 digits.",
        normalized: digitsOnly,
      };
    return { ok: true, normalized: digitsOnly };
  };

  /* ---------------------------
     Save profile (full page Save)
  --------------------------- */
  const handleSaveProfile = async () => {
    const ageCheck = validateAge(profile.age);
    if (!ageCheck.ok) {
      setPersonalErrors((prev) => ({ ...prev, age: ageCheck.message }));
      alert(ageCheck.message);
      return;
    } else {
      setPersonalErrors((prev) => ({ ...prev, age: "" }));
    }

    const phoneCheck = validatePhone(profile.phone);
    if (!phoneCheck.ok) {
      setPersonalErrors((prev) => ({ ...prev, phone: phoneCheck.message }));
      alert(phoneCheck.message);
      return;
    } else {
      setPersonalErrors((prev) => ({ ...prev, phone: "" }));
      if (phoneCheck.normalized) {
        setProfile((prev) => ({ ...prev, phone: phoneCheck.normalized }));
      }
    }

    setSavingProfile(true);
    try {
      const form = new FormData();
      // include the new fields here
      const fields = [
        "name",
        "email",
        "phone",
        "location",
        "about_me",
        "notice_period",
        "age",
        "gender",
        "expected_salary", // ✅ include in payload
        "previous_salary", // ✅ NEW: send to API as previous_salary
      ];

      fields.forEach((k) => {
        const v = profile[k];
        if (v !== undefined && v !== null) form.append(k, String(v));
      });

      if (imageFileRef.current instanceof File)
        form.append("image", imageFileRef.current, imageFileRef.current.name);
      if (removeImage) form.append("remove_image", "1");

      if (resumeFileRef.current instanceof File)
        form.append(
          "resume",
          resumeFileRef.current,
          resumeFileRef.current.name
        );

      form.append("employments", JSON.stringify(employments || []));
      form.append("educations", JSON.stringify(educations || []));
      form.append("projects", JSON.stringify(projects || []));
      form.append("languages", JSON.stringify(languages || []));
      form.append("skills", (profile.skills || []).join(", "));

      await AuthAPI.updateCandidateDetails(form);

      await refreshProfileLists();
    } catch (err) {
      console.error("save profile", err);
      try {
        const msg =
          err?.response?.data?.message ??
          err?.message ??
          "Failed to save profile";
        alert(msg);
      } catch {}
    } finally {
      setSavingProfile(false);
    }
  };

  const saveSkillsImmediate = async (skillsArr) => {
    setSkillsSaving(true);
    try {
      const arr = Array.isArray(skillsArr)
        ? skillsArr.map((s) => String(s).trim()).filter(Boolean)
        : [];
      const form = new FormData();
      form.append("skills", arr.join(","));
      await AuthAPI.updateCandidateDetails(form);
      setProfile((prev) => ({ ...prev, skills: arr }));
      setSkillsEditorValue(arr.join("\n"));
      setSkillsSelected(arr.slice());
      await refreshProfileLists();
      return true;
    } catch (err) {
      console.error("saveSkillsImmediate error", err);
      return false;
    } finally {
      setSkillsSaving(false);
    }
  };

  /* ---------------------------
     Change password
  --------------------------- */
  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      alert("All fields are required.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New password and Confirm password must match.");
      return;
    }

    const passwordPattern = /^[A-Z](?=.*[0-9])(?=.*[!@#$%^&*]).{5,}$/;

    if (!passwordPattern.test(newPassword)) {
      alert(
        "Password must start with a capital letter and include at least one number and one special character (!@#$%^&*)."
      );
      return;
    }

    setChangingPassword(true);
    try {
      await AuthAPI.changePassword({
        old_password: oldPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });

      alert("Password changed successfully.");

      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      console.error("change password", err);
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to change password";
      alert(msg);
    } finally {
      setChangingPassword(false);
    }
  };

  /* ---------------------------
     Helpers to map UI -> API payloads and back
  --------------------------- */
  function initialToLocalEmployment(initial) {
    if (!initial) return {};
    const local = {};
    if (initial.job_title !== undefined) local.title = initial.job_title;
    if (initial.company !== undefined) local.company = initial.company;
    if (initial.start_year && initial.start_month) {
      const mm = String(initial.start_month).padStart(2, "0");
      local.start = `${initial.start_year}-${mm}`;
    } else if (initial.start_year) local.start = `${initial.start_year}-01`;
    if (initial.end_year && initial.end_month) {
      const mm = String(initial.end_month).padStart(2, "0");
      local.end = `${initial.end_year}-${mm}`;
    } else if (initial.end_year) local.end = `${initial.end_year}-01`;
    if (initial.is_current !== undefined) local.current = !!initial.is_current;
    if (initial.description !== undefined) local.description =
      initial.description;
    if (initial.employment_type !== undefined)
      local.employment_type = initial.employment_type;
    if (initial.previous_salary !== undefined)
      local.salary = initial.previous_salary; // ✅ map previous_salary -> local.salary
    return local;
  }

  function localEmploymentToAPIPayload(local, existingId) {
    const payload = {};
    if (existingId) payload.id = existingId;
    payload.job_title = local.title;
    payload.company = local.company;
    payload.description = local.description ?? "";
    payload.is_current = !!local.current;
    payload.previous_salary =
      local.salary !== undefined && local.salary !== null
        ? local.salary
        : null; // ✅ send as previous_salary
    if (local.start) {
      const parts = String(local.start).split("-");
      payload.start_year = parseInt(parts[0], 10);
      payload.start_month = parts[1] ? parseInt(parts[1], 10) : 1;
    }
    if (!payload.is_current) {
      if (local.end) {
        const parts = String(local.end).split("-");
        payload.end_year = parseInt(parts[0], 10);
        payload.end_month = parts[1] ? parseInt(parts[1], 10) : 1;
      }
    } else {
      payload.end_year = null;
      payload.end_month = null;
    }
    return payload;
  }

  function initialToLocalEducation(initial) {
    const local = {};
    if (!initial) return local;
    if (initial.institution !== undefined) local.institution =
      initial.institution;
    if (initial.course !== undefined) local.course = initial.course;
    if (initial.specialization !== undefined)
      local.specialization = initial.specialization;
    if (initial.marks !== undefined) local.marks = initial.marks;
    if (initial.start_year) local.fromMonth = `${initial.start_year}-01`;
    if (initial.end_year) local.toMonth = `${initial.end_year}-01`;
    return local;
  }

  function localEducationToAPIPayload(local, existingId) {
    const payload = {};
    if (existingId) payload.id = existingId;
    payload.institution = local.institution;
    payload.course = local.course;
    payload.specialization = local.specialization ?? "";
    payload.marks = local.marks ?? "";
    if (local.fromMonth) {
      const parts = String(local.fromMonth).split("-");
      payload.start_year = parseInt(parts[0], 10);
    }
    if (local.toMonth) {
      const parts = String(local.toMonth).split("-");
      payload.end_year = parseInt(parts[0], 10);
    }
    return payload;
  }

  function initialToLocalProject(initial) {
    const local = {};
    if (!initial) return local;
    if (initial.project_name !== undefined) local.title = initial.project_name;
    if (initial.description !== undefined) local.details = initial.description;
    if (initial.start_year && initial.start_month) {
      const mm = String(initial.start_month).padStart(2, "0");
      local.from = `${initial.start_year}-${mm}-01`;
    } else if (initial.start_year)
      local.from = `${initial.start_year}-01-01`;
    if (initial.end_year && initial.end_month) {
      const mm = String(initial.end_month).padStart(2, "0");
      local.to = `${initial.end_year}-${mm}-01`;
    } else if (initial.end_year) local.to = `${initial.end_year}-01-01`;
    if (initial.is_current !== undefined) local.current = !!initial.is_current;
    if (initial.role !== undefined) local.role = initial.role;
    if (initial.url !== undefined) local.url = initial.url;
    return local;
  }

  function localProjectToAPIPayload(local, existingId) {
    const payload = {};
    if (existingId) payload.id = existingId;
    payload.project_name = local.title;
    payload.description = local.details ?? "";
    payload.role = local.role ?? "";
    payload.is_current = !!local.current;
    if (local.from) {
      const parts = String(local.from).split("-");
      payload.start_year = parseInt(parts[0], 10);
      payload.start_month = parts[1] ? parseInt(parts[1], 10) : 1;
    }
    if (!payload.is_current && local.to) {
      const parts = String(local.to).split("-");
      payload.end_year = parseInt(parts[0], 10);
      payload.end_month = parts[1] ? parseInt(parts[1], 10) : 1;
    } else if (payload.is_current) {
      payload.end_year = null;
      payload.end_month = null;
    }
    if (local.url) payload.url = local.url;
    return payload;
  }

  function initialToLocalLanguage(initial) {
    const local = {};
    if (!initial) return local;
    if (initial.language !== undefined) local.name = initial.language;
    if (initial.proficiency !== undefined)
      local.proficiency = initial.proficiency;
    return local;
  }

  function localLanguageToAPIPayload(local, existingId) {
    const payload = {};
    if (existingId) payload.id = existingId;
    payload.language = local.name;
    payload.proficiency = local.proficiency ?? "";
    if (local.read !== undefined) payload.read = !!local.read;
    if (local.write !== undefined) payload.write = !!local.write;
    if (local.speak !== undefined) payload.speak = !!local.speak;
    return payload;
  }

  /* ---------------------------
     Refresh server canonical lists
  --------------------------- */
  const refreshProfileLists = async () => {
    try {
      const res = await AuthAPI.getMyDetails();
      const data = res?.data?.data ?? res?.data ?? {};
      setEmployments(
        Array.isArray(data.experiences)
          ? data.experiences
          : Array.isArray(data.employments)
          ? data.employments
          : []
      );
      setEducations(Array.isArray(data.educations) ? data.educations : []);
      setProjects(Array.isArray(data.projects) ? data.projects : []);
      setLanguages(Array.isArray(data.languages) ? data.languages : []);
      setProfile((prev) => ({
        ...prev,
        name: data.name ?? prev.name,
        email: data.email ?? prev.email,
        phone: data.phone ?? prev.phone,
        location: data.location ?? prev.location,
        about_me: data.about_me ?? data.aboutMe ?? prev.about_me,
        image: data.image ?? prev.image,
        resume: data.resume ?? prev.resume,
        skills: Array.isArray(data.skills)
          ? data.skills
          : data.skills
          ? String(data.skills)
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : prev.skills,
        notice_period:
          data.notice_period ??
          data.noticePeriod ??
          prev.notice_period ??
          "",
        age: data.age ?? prev.age ?? "",
        gender: data.gender ?? data.gendet ?? prev.gender ?? "",
        expected_salary:
          data.expected_salary ??
          data.expectedSalary ??
          prev.expected_salary ??
          "",
        previous_salary: // ✅ refresh
          data.previous_salary ??
          data.previousSalary ??
          prev.previous_salary ??
          "",
      }));

      if (
        data.resume &&
        typeof data.resume === "string" &&
        (data.resume.startsWith("http") || data.resume.endsWith(".pdf"))
      ) {
        setResumePreviewUrl(data.resume);
      }
      const ts =
        data.resume_updated_at ??
        data.resumeUpdatedAt ??
        data.updated_at ??
        data.updatedAt ??
        null;
      if (ts) setResumeUpdatedAt(ts);

      const skillsArray = Array.isArray(data.skills)
        ? data.skills
        : data.skills
        ? String(data.skills)
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [];
      setSkillsEditorValue(skillsArray.join("\n"));
      setSkillsSelected(skillsArray.slice());

      return true;
    } catch (err) {
      console.error("refreshProfileLists error", err);
      return false;
    } finally {
      window.location.reload();
    }
  };

  /* ---------------------------
     EXPERIENCE CRUD
  --------------------------- */
  const createExperience = async (local) => {
    const tempId = genTempId();
    const tempItem = {
      id: tempId,
      job_title: local.title,
      company: local.company,
      description: local.description,
      is_current: !!local.current,
      start_year: local.start
        ? parseInt(local.start.split("-")[0], 10)
        : undefined,
      start_month: local.start
        ? parseInt(local.start.split("-")[1], 10)
        : undefined,
      previous_salary: local.salary ?? null, // ✅ keep salary in optimistic item
      __pending: true,
    };
    setEmployments((prev) => [tempItem, ...prev]);

    try {
      const payload = localEmploymentToAPIPayload(local);
      const res = await AuthAPI.createExperience(payload);
      const created = res?.data?.data ?? res?.data ?? res;
      if (created && (created.id || created._id)) {
        setEmployments((prev) =>
          prev.map((it) => (it.id === tempId ? created : it))
        );
        return created;
      }
      await refreshProfileLists();
      return null;
    } catch (err) {
      console.error("createExperience error", err);
      setEmployments((prev) => prev.filter((it) => it.id !== tempId));
      await refreshProfileLists();
      return null;
    } finally {
      window.location.reload();
    }
  };

  const updateExperience = async (local, id) => {
    try {
      const payload = localEmploymentToAPIPayload(local);
      payload.id = id;
      await AuthAPI.updateExperience(payload);
      await refreshProfileLists();
      return null;
    } catch (err) {
      console.error("updateExperience error", err);
      await refreshProfileLists();
      return null;
    } finally {
      window.location.reload();
    }
  };

  const deleteExperience = async (id) => {
    const prevList = employments.slice();
    setEmployments((prev) => prev.filter((it) => (it.id ?? it._id) !== id));
    try {
      const res = await AuthAPI.deleteExperience(id);
      if (res && (res.status === 204 || res.status === 200)) return true;
      const ok = res?.data?.success ?? res?.data?.deleted ?? true;
      if (ok) return true;
      await refreshProfileLists();
      return true;
    } catch (err) {
      console.error("deleteExperience error", err);
      setEmployments(prevList);
      await refreshProfileLists();
      return false;
    } finally {
      window.location.reload();
    }
  };

  /* ---------------------------
     EDUCATION / PROJECT / LANGUAGE CRUD
     (unchanged except for reloads)
  --------------------------- */
  const createEducation = async (local) => {
    const tempId = genTempId();
    const tempItem = {
      id: tempId,
      institution: local.institution,
      course: local.course,
      specialization: local.specialization,
      marks: local.marks,
      __pending: true,
    };
    setEducations((prev) => [tempId, ...prev]);
    try {
      const payload = localEducationToAPIPayload(local);
      const res = await AuthAPI.createEducation(payload);
      const created = res?.data?.data ?? res?.data ?? res;
      if (created && (created.id || created._id)) {
        setEducations((prev) =>
          prev.map((it) => (it.id === tempId ? created : it))
        );
        return created;
      }
      await refreshProfileLists();
      return null;
    } catch (err) {
      console.error("createEducation error", err);
      setEducations((prev) => prev.filter((it) => it.id !== tempId));
      await refreshProfileLists();
      return null;
    } finally {
      window.location.reload();
    }
  };

  const updateEducation = async (local, id) => {
    try {
      const payload = localEducationToAPIPayload(local);
      payload.id = id;
      await AuthAPI.updateEducation(payload);
      await refreshProfileLists();
      return null;
    } catch (err) {
      console.error("updateEducation error", err);
      return null;
    } finally {
      window.location.reload();
    }
  };

  const deleteEducation = async (id) => {
    const prevList = educations.slice();
    setEducations((prev) => prev.filter((it) => (it.id ?? it._id) !== id));
    try {
      const res = await AuthAPI.deleteEducation(id);
      if (res && (res.status === 204 || res.status === 200)) return true;
      const ok = res?.data?.success ?? res?.data?.deleted ?? true;
      if (ok) return true;
      await refreshProfileLists();
      return true;
    } catch (err) {
      console.error("deleteEducation error", err);
      setEducations(prevList);
      await refreshProfileLists();
      return false;
    } finally {
      window.location.reload();
    }
  };

  const createProject = async (local) => {
    const tempId = genTempId();
    const tempItem = {
      id: tempId,
      project_name: local.title,
      description: local.details,
      role: local.role,
      is_current: !!local.current,
      start_year: local.from
        ? parseInt(local.from.split("-")[0], 10)
        : undefined,
      start_month: local.from
        ? parseInt(local.from.split("-")[1], 10)
        : undefined,
      __pending: true,
    };
    setProjects((prev) => [tempItem, ...prev]);
    try {
      const payload = localProjectToAPIPayload(local);
      const res = await AuthAPI.createProject(payload);
      const created = res?.data?.data ?? res?.data ?? res;
      if (created && (created.id || created._id)) {
        setProjects((prev) =>
          prev.map((it) => (it.id === tempId ? created : it))
        );
        return created;
      }
      await refreshProfileLists();
      return null;
    } catch (err) {
      console.error("createProject error", err);
      setProjects((prev) => prev.filter((it) => it.id !== tempId));
      await refreshProfileLists();
      return null;
    } finally {
      window.location.reload();
    }
  };

  const updateProject = async (local, id) => {
    try {
      const payload = localProjectToAPIPayload(local);
      payload.id = id;
      await AuthAPI.updateProject(payload);
      await refreshProfileLists();
      return null;
    } catch (err) {
      console.error("updateProject error", err);
      return null;
    } finally {
      window.location.reload();
    }
  };

  const deleteProject = async (id) => {
    const prevList = projects.slice();
    setProjects((prev) => prev.filter((it) => (it.id ?? it._id) !== id));
    try {
      const res = await AuthAPI.deleteProject(id);
      if (res && (res.status === 204 || res.status === 200)) return true;
      const ok = res?.data?.success ?? res?.data?.deleted ?? true;
      if (ok) return true;
      await refreshProfileLists();
      return true;
    } catch (err) {
      console.error("deleteProject error", err);
      setProjects(prevList);
      await refreshProfileLists();
      return null;
    } finally {
      window.location.reload();
    }
  };

  const createLanguage = async (local) => {
    const tempId = genTempId();
    const tempItem = {
      id: tempId,
      language: local.name,
      proficiency: local.proficiency,
      __pending: true,
    };
    setLanguages((prev) => [tempItem, ...prev]);
    try {
      const payload = localLanguageToAPIPayload(local);
      const res = await AuthAPI.createLanguage(payload);
      const created = res?.data?.data ?? res?.data ?? res;
      if (created && (created.id || created._id)) {
        setLanguages((prev) =>
          prev.map((it) => (it.id === tempId ? created : it))
        );
        return created;
      }
      await refreshProfileLists();
      return null;
    } catch (err) {
      console.error("createLanguage error", err);
      setLanguages((prev) => prev.filter((it) => it.id !== tempId));
      await refreshProfileLists();
      return null;
    } finally {
      window.location.reload();
    }
  };

  const updateLanguage = async (local, id) => {
    try {
      const payload = localLanguageToAPIPayload(local);
      payload.id = id;
      await AuthAPI.updateLanguage(payload);
      await refreshProfileLists();
      return null;
    } catch (err) {
      console.error("updateLanguage error", err);
      return null;
    } finally {
      window.location.reload();
    }
  };

  const deleteLanguage = async (id) => {
    const prevList = languages.slice();
    setLanguages((prev) => prev.filter((it) => (it.id ?? it._id) !== id));
    try {
      const res = await AuthAPI.deleteLanguage(id);
      if (res && (res.status === 204 || res.status === 200)) return true;
      const ok = res?.data?.success ?? res?.data?.deleted ?? true;
      if (ok) return true;
      await refreshProfileLists();
      return true;
    } catch (err) {
      console.error("deleteLanguage error", err);
      setLanguages(prevList);
      await refreshProfileLists();
      return false;
    } finally {
      window.location.reload();
    }
  };

  /* ---------------------------
     Modal save / cancel flow
  --------------------------- */
  const modalSave = async (payload) => {
    switch (modalType) {
      case "employment": {
        const isEdit =
          editing &&
          Object.keys(editing).length > 0 &&
          (editing.id || editing._id);
        const id = editing?.id ?? editing?._id;
        const local = isEdit ? { ...editing, ...payload, id } : { ...payload };
        setModalOpen(false);
        setEditing(null);
        if (isEdit) {
          const updated = await updateExperience(local, id);
          if (!updated) await refreshProfileLists();
        } else {
          const created = await createExperience(local);
          if (!created) await refreshProfileLists();
        }
        break;
      }

      case "education": {
        const local = { ...editing, ...payload };
        const isEdit =
          editing &&
          Object.keys(editing).length > 0 &&
          (editing.id || editing._id);
        const id = editing?.id ?? editing?._id;
        setModalOpen(false);
        setEditing(null);
        if (isEdit) {
          const updated = await updateEducation(local, id);
          if (!updated) await refreshProfileLists();
        } else {
          const created = await createEducation(local);
          if (!created) await refreshProfileLists();
        }
        break;
      }

      case "project": {
        const local = { ...editing, ...payload };
        const isEdit =
          editing &&
          Object.keys(editing).length > 0 &&
          (editing.id || editing._id);
        const id = editing?.id ?? editing?._id;
        setModalOpen(false);
        setEditing(null);
        if (isEdit) {
          const updated = await updateProject(local, id);
          if (!updated) await refreshProfileLists();
        } else {
          const created = await createProject(local);
          if (!created) await refreshProfileLists();
        }
        break;
      }

      case "language": {
        const local = { ...editing, ...payload };
        const isEdit =
          editing &&
          Object.keys(editing).length > 0 &&
          (editing.id || editing._id);
        const id = editing?.id ?? editing?._id;
        setModalOpen(false);
        setEditing(null);
        if (isEdit) {
          const updated = await updateLanguage(local, id);
          if (!updated) await refreshProfileLists();
        } else {
          const created = await createLanguage(local);
          if (!created) await refreshProfileLists();
        }
        break;
      }

      case "skills": {
        let arr = Array.isArray(skillsSelected)
          ? skillsSelected.map((s) => String(s).trim()).filter(Boolean)
          : [];
        if (arr.length === 0 && skillsEditorValue && String(skillsEditorValue).trim()) {
          arr = String(skillsEditorValue)
            .split(/\r?\n|,/)
            .map((s) => s.trim())
            .filter(Boolean);
        }
        await saveSkillsImmediate(arr);
        setModalOpen(false);
        setEditing(null);
        setCustomSkillInput("");
        break;
      }

      default:
        setModalOpen(false);
        setEditing(null);
        break;
    }
  };

  const modalCancel = () => {
    setModalOpen(false);
    setEditing(null);
    setModalNotification({ type: "", message: "" });
    setRemoveImage(false);
    setPersonalErrors({ phone: "", age: "" });
  };

  const handleDelete = async (listKey, id) => {
    switch (listKey) {
      case "employments": {
        const ok = await deleteExperience(id);
        if (!ok) await refreshProfileLists();
        break;
      }
      case "educations": {
        const ok = await deleteEducation(id);
        if (!ok) await refreshProfileLists();
        break;
      }
      case "projects": {
        const ok = await deleteProject(id);
        if (!ok) await refreshProfileLists();
        break;
      }
      case "languages": {
        const ok = await deleteLanguage(id);
        if (!ok) await refreshProfileLists();
        break;
      }
      default:
        break;
    }
  };

  const renderModalBody = () => {
    switch (modalType) {
      case "employment":
        return (
          <EmploymentForm
            initial={editing || {}}
            onSave={modalSave}
            onCancel={modalCancel}
          />
        );
      case "education":
        return (
          <EducationForm
            initial={editing || {}}
            onSave={modalSave}
            onCancel={modalCancel}
          />
        );
      case "project":
        return (
          <ProjectForm
            initial={editing || {}}
            onSave={modalSave}
            onCancel={modalCancel}
          />
        );
      case "language":
        return (
          <LanguageForm
            initial={editing || {}}
            onSave={modalSave}
            onCancel={modalCancel}
            commonLanguages={commonLanguages}
          />
        );
      case "personal":
        return (
          <form
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            {modalNotification.message && (
              <div
                className={`mb-4 p-3 rounded text-sm ${
                  modalNotification.type === "error"
                    ? "bg-red-50 text-red-700 border border-red-100"
                    : "bg-green-50 text-green-700 border border-green-100"
                }`}
              >
                {modalNotification.message}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-600 mb-1 block">
                  Full name
                </label>
                <input
                  value={profile.name}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      name: e.target.value,
                    })
                  }
                  placeholder="Full name"
                  className="border p-2 rounded w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600 mb-1 block">
                  Email
                </label>
                <input
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      email: e.target.value,
                    })
                  }
                  placeholder="Email"
                  className="border p-2 rounded w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600 mb-1 block">
                  Phone
                </label>
                <input
                  value={profile.phone || ""}
                  onChange={(e) => {
                    const cleaned = String(e.target.value || "")
                      .replace(/\D/g, "")
                      .slice(0, 10);
                    setProfile((prev) => ({ ...prev, phone: cleaned }));
                    setPersonalErrors((prev) => ({ ...prev, phone: "" }));
                  }}
                  placeholder="Phone"
                  className="border p-2 rounded w-full"
                  inputMode="numeric"
                  pattern="\d*"
                  maxLength={10}
                />
                {personalErrors.phone && (
                  <div className="text-xs text-red-600 mt-1">
                    {personalErrors.phone}
                  </div>
                )}
              </div>
              <div>
                <label className="text-xs text-slate-600 mb-1 block">
                  Location
                </label>
                <input
                  value={profile.location}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      location: e.target.value,
                    })
                  }
                  placeholder="Location"
                  className="border p-2 rounded w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600 mb-1 block">
                  Notice Period
                </label>
                <input
                  value={profile.notice_period}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      notice_period: e.target.value,
                    })
                  }
                  placeholder="Notice period"
                  className="border p-2 rounded w-full"
                />
              </div>
              <div>
                <label className="text-xs text-slate-600 mb-1 block">
                  Age
                </label>
                <input
                  value={profile.age || ""}
                  onChange={(e) => {
                    const cleaned = String(e.target.value || "")
                      .replace(/\D/g, "")
                      .slice(0, 4);
                    setProfile((prev) => ({ ...prev, age: cleaned }));
                    setPersonalErrors((prev) => ({ ...prev, age: "" }));
                  }}
                  placeholder="Age"
                  className="border p-2 rounded w-full"
                  inputMode="numeric"
                  pattern="\d*"
                  maxLength={4}
                />
                {personalErrors.age && (
                  <div className="text-xs text-red-600 mt-1">
                    {personalErrors.age}
                  </div>
                )}
              </div>
              <div>
                <label className="text-xs text-slate-600 mb-1 block">
                  Gender
                </label>
                <input
                  value={profile.gender}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      gender: e.target.value,
                    })
                  }
                  placeholder="Gender"
                  className="border p-2 rounded w-full"
                />
              </div>

              {/* ✅ NEW Expected Salary field */}
              <div>
                <label className="text-xs text-slate-600 mb-1 block">
                  Expected Salary
                </label>
                <input
                  value={profile.expected_salary || ""}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      expected_salary: e.target.value,
                    })
                  }
                  placeholder="Expected salary"
                  className="border p-2 rounded w-full"
                />
              </div>

              {/* ✅ NEW Previous Salary field (below Expected Salary) */}
              <div>
                <label className="text-xs text-slate-600 mb-1 block">
                  Previous Salary
                </label>
                <input
                  value={profile.previous_salary || ""}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      previous_salary: e.target.value,
                    })
                  }
                  placeholder="Previous salary"
                  className="border p-2 rounded w-full"
                />
              </div>
            </div>

            <div className="mt-2">
              <label className="block text-sm text-slate-600 mb-2">
                About
              </label>
              <textarea
                value={profile.about_me}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    about_me: e.target.value,
                  })
                }
                rows={4}
                className="w-full border p-2 rounded"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-3 items-start">
              <label className="flex items-center gap-2 bg-slate-100 px-3 py-2 rounded cursor-pointer">
                <Upload size={16} /> Upload Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageFile(e.target.files?.[0])}
                  className="hidden"
                />
              </label>

              <label className="flex items-center gap-2 bg-slate-100 px-3 py-2 rounded cursor-pointer">
                <Upload size={16} /> Upload Resume (PDF)
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleResumeFile(e.target.files?.[0])}
                  className="hidden"
                />
              </label>
            </div>

            <div className="flex justify-end gap-3 mt-4">
              <button
                type="button"
                onClick={modalCancel}
                className="px-4 py-2 bg-gray-100 rounded"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={savePersonal}
                className="px-4 py-2 bg-teal-600 text-white rounded"
              >
                Save
              </button>
            </div>
          </form>
        );
      case "skills":
        return (
          <div>
            <label className="text-sm text-slate-600 mb-2 block">
              Select Key Skills
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                placeholder="Add a skill (press Enter or Add)"
                value={customSkillInput}
                onChange={(e) => setCustomSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    const s = (customSkillInput || "").trim();
                    if (s && !skillsSelected.includes(s))
                      setSkillsSelected((prev) => [s, ...prev]);
                    setCustomSkillInput("");
                  }
                }}
                className="border p-2 rounded w-full"
              />
              <button
                type="button"
                onClick={() => {
                  const s = (customSkillInput || "").trim();
                  if (s && !skillsSelected.includes(s))
                    setSkillsSelected((prev) => [s, ...prev]);
                  setCustomSkillInput("");
                }}
                className="px-3 py-2 bg-gray-100 rounded"
              >
                Add
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3 max-h-48 overflow-auto pr-2">
              {(commonSkills || []).map((sk) => {
                const checked = skillsSelected.includes(sk);
                return (
                  <label
                    key={sk}
                    className="flex items-center gap-2 cursor-pointer text-sm bg-slate-50 px-2 py-1 rounded"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => {
                        if (checked)
                          setSkillsSelected((prev) =>
                            prev.filter((x) => x !== sk)
                          );
                        else
                          setSkillsSelected((prev) => [sk, ...prev]);
                      }}
                    />
                    <span className="truncate">{sk}</span>
                  </label>
                );
              })}
            </div>

            <div className="mb-3">
              <div className="text-xs text-slate-500 mb-1">Selected</div>
              <div className="flex flex-wrap gap-2">
                {skillsSelected.length === 0 ? (
                  <div className="text-sm text-slate-500">
                    No skills selected.
                  </div>
                ) : (
                  skillsSelected.map((sk, idx) => (
                    <div
                      key={`${sk}-${idx}`}
                      className="flex items-center gap-2 bg-teal-50 border border-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm"
                    >
                      <span className="truncate max-w-[160px]">{sk}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setSkillsSelected((prev) =>
                            prev.filter((x) => x !== sk)
                          )
                        }
                        className="text-teal-600 p-0.5"
                        aria-label={`Remove ${sk}`}
                        title={`Remove ${sk}`}
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="text-xs text-slate-500 mb-3">
              Tip: choose from the list or add your own skill.
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const modalFooter = (() => {
    if (!modalType) return null;

    if (modalType === "skills") {
      const handleSaveSkills = async () => {
        let arr = Array.isArray(skillsSelected)
          ? skillsSelected.map((s) => String(s).trim()).filter(Boolean)
          : [];

        if (arr.length === 0 && skillsEditorValue.trim()) {
          arr = skillsEditorValue
            .split(/\r?\n|,/)
            .map((s) => s.trim())
            .filter(Boolean);
        }

        await saveSkillsImmediate(arr);
        setModalOpen(false);
        setEditing(null);
        setCustomSkillInput("");
      };

      return (
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={modalCancel}
            className="px-4 py-2 bg-gray-100 rounded"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={skillsSaving}
            onClick={handleSaveSkills}
            className="px-4 py-2 bg-teal-600 text-white rounded"
          >
            {skillsSaving ? "Saving..." : "Save"}
          </button>
        </div>
      );
    }

    if (modalType === "personal") {
      return null;
    }

    return null;
  })();

  async function savePersonal() {
    setModalNotification({ type: "", message: "" });
    const ageCheck = validateAge(profile.age);
    if (!ageCheck.ok) {
      setModalNotification({ type: "error", message: ageCheck.message });
      return;
    }
    const phoneCheck = validatePhone(profile.phone);
    if (!phoneCheck.ok) {
      setModalNotification({ type: "error", message: phoneCheck.message });
      return;
    }

    const form = new FormData();

    const fields = [
      "name",
      "email",
      "phone",
      "location",
      "about_me",
      "notice_period",
      "age",
      "gender",
      "expected_salary", // ✅ send expected_salary
      "previous_salary", // ✅ send previous_salary
    ];

    fields.forEach((k) => {
      const v = profile[k];
      if (v !== undefined && v !== null) form.append(k, String(v));
    });

    if (imageFileRef.current instanceof File) {
      form.append("image", imageFileRef.current, imageFileRef.current.name);
    } else if (removeImage) {
      form.append("remove_image", "1");
    }

    if (resumeFileRef.current instanceof File)
      form.append(
        "resume",
        resumeFileRef.current,
        resumeFileRef.current.name
      );

    setModalNotification({ type: "info", message: "Saving…" });

    try {
      await AuthAPI.updateCandidateDetails(form);
      setModalNotification({
        type: "success",
        message: "Saved successfully — refreshing…",
      });

      try {
        await refreshProfileLists();
      } catch {}

      window.location.reload();
    } catch (err) {
      console.error("savePersonal error", err);
      const msg =
        err?.response?.data?.message ??
        err?.message ??
        "Failed to save personal details";
      setModalNotification({ type: "error", message: msg });
    }
  }

  const formatDate = (isoDate) => {
    if (!isoDate) return "";
    try {
      const d = new Date(isoDate);
      const dd = String(d.getDate()).padStart(2, "0");
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const yyyy = d.getFullYear();
      return `${dd}/${mm}/${yyyy}`;
    } catch {
      return isoDate;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-slate-600">Loading profile…</div>
      </div>
    );
  }

  return (
    <div className=" bg-slate-50 min-h-screen py-10">
      <div className="max-w-5xl mx-auto space-y-6 px-3 sm:px-4 text-left">
        <Card className="flex flex-col sm:flex-row sm:items-center sm:justify-between items-start gap-5 text-left">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-teal-100 to-cyan-50 border border-teal-200 overflow-hidden flex-shrink-0 flex items-center justify-center">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="avatar"
                className="w-full h-full object-cover"
              />
            ) : profile.image ? (
              <img
                src={profile.image}
                alt="avatar"
                className="w-full h-full object-cover"
              />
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
                onClick={() => {
                  setModalType("personal");
                  setEditing({});
                  setModalOpen(true);
                }}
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
              <span className="font-medium">
                {profile.notice_period || ""}
              </span>
            </div>

            {/* 👇 Email just below Notice Period */}
            <div className="text-sm text-slate-600 mt-3 whitespace-pre-wrap font-bold">
              Email:{" "}
              <span className="font-medium">{profile.email || ""}</span>
            </div>

            <div className="text-sm text-slate-600 mt-3 whitespace-pre-wrap font-bold">
              Age: <span className="font-medium">{profile.age || ""}</span>
            </div>

            <div className="text-sm text-slate-600 mt-3 whitespace-pre-wrap font-bold">
              Gender:{" "}
              <span className="font-medium">{profile.gender || ""}</span>
            </div>

            {/* ✅ Display expected salary */}
            <div className="text-sm text-slate-600 mt-3 whitespace-pre-wrap font-bold">
              Expected Salary:{" "}
              <span className="font-medium">
                {profile.expected_salary || ""}
              </span>
            </div>

            {/* ✅ Display previous salary just under expected salary */}
            <div className="text-sm text-slate-600 mt-3 whitespace-pre-wrap font-bold">
              Previous Salary:{" "}
              <span className="font-medium">
                {profile.previous_salary || ""}
              </span>
            </div>
          </div>
        </Card>

        <Card>
          <SectionHeader
            title="Resume"
            actions={
              <>
                <button
                  onClick={downloadResume}
                  className="px-3 py-1 rounded bg-gray-100 flex items-center gap-2 text-sm"
                >
                  <Download size={14} /> Download
                </button>
                <label className="flex items-center gap-2 bg-teal-600 text-white px-3 py-1 rounded cursor-pointer">
                  <Upload size={14} /> Upload
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => handleResumeFile(e.target.files?.[0])}
                    className="hidden"
                  />
                </label>
              </>
            }
          />
          <div className="mt-3 text-sm text-slate-600">
            Resume:{" "}
            <span className="font-medium">
              {profile.resume || "No resume uploaded"}
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-400">
            Tip: Click "Download" to fetch the file — it will not download
            automatically.
          </div>
        </Card>

        <Card>
          <SectionHeader
            title="Key skills"
            actions={
              <>
                <button
                  onClick={() => {
                    setModalType("skills");
                    setEditing({});
                    setSkillsSelected(
                      Array.isArray(profile.skills)
                        ? profile.skills.slice()
                        : []
                    );
                    setSkillsEditorValue(
                      Array.isArray(profile.skills)
                        ? profile.skills.join("\n")
                        : String(profile.skills || "")
                    );
                    setCustomSkillInput("");
                    setModalOpen(true);
                  }}
                  className="px-3 py-1 rounded bg-teal-600 text-white text-sm flex items-center gap-2"
                >
                  <Plus size={14} /> Add
                </button>
              </>
            }
          />
          <div className="mt-4 flex flex-wrap gap-2">
            {(profile.skills || []).length === 0 ? (
              <div className="text-sm text-slate-500">No skills added.</div>
            ) : (
              (profile.skills || []).map((sk, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-slate-100 rounded-full px-3 py-1 text-sm"
                >
                  <span>{sk}</span>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card>
          <SectionHeader
            title="Employment"
            actions={
              <button
                onClick={() => {
                  setModalType("employment");
                  setEditing({});
                  setModalOpen(true);
                }}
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
                          ? `${String(emp.start_month).padStart(
                              2,
                              "0"
                            )}/${emp.start_year}`
                          : "—"}{" "}
                        —{" "}
                        {emp.is_current
                          ? "Present"
                          : emp.end_year && emp.end_month
                          ? `${String(emp.end_month).padStart(
                              2,
                              "0"
                            )}/${emp.end_year}`
                          : "—"}
                      </span>
                    </div>
                    <div className="mt-2 text-sm text-slate-600">
                      Description:{" "}
                      <span className="font-medium">
                        {emp.description || "—"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <button
                      onClick={() => {
                        setModalType("employment");
                        setEditing(emp);
                        setModalOpen(true);
                      }}
                      className="p-2 rounded hover:bg-gray-100"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() =>
                        handleDelete("employments", emp.id ?? emp._id)
                      }
                      className="p-2 rounded hover:bg-gray-100 text-red-600"
                    >
                      <Trash size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card>
          <SectionHeader
            title="Education"
            actions={
              <button
                onClick={() => {
                  setModalType("education");
                  setEditing({});
                  setModalOpen(true);
                }}
                className="flex items-center gap-2 px-3 py-1 bg-teal-600 text-white rounded text-sm"
              >
                <Plus size={14} /> Add
              </button>
            }
          />
          <div className="mt-4 space-y-3">
            {educations.length === 0 ? (
              <div className="text-sm text-slate-500">
                No education added yet.
              </div>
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
                      onClick={() => {
                        setModalType("education");
                        setEditing(edu);
                        setModalOpen(true);
                      }}
                      className="p-2 rounded hover:bg-gray-100"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() =>
                        handleDelete("educations", edu.id ?? edu._id)
                      }
                      className="p-2 rounded hover:bg-gray-100 text-red-600"
                    >
                      <Trash size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card>
          <SectionHeader
            title="Projects"
            actions={
              <button
                onClick={() => {
                  setModalType("project");
                  setEditing({});
                  setModalOpen(true);
                }}
                className="flex items-center gap-2 px-3 py-1 bg-teal-600 text-white rounded text-sm"
              >
                <Plus size={14} /> Add
              </button>
            }
          />
          <div className="mt-4 space-y-3">
            {projects.length === 0 ? (
              <div className="text-sm text-slate-500">No projects added.</div>
            ) : (
              projects.map((p) => (
                <div
                  key={p.id ?? p._id}
                  className="flex items-start justify-between border border-gray-100 rounded p-3"
                >
                  <div>
                    <div className="text-sm font-semibold">
                      Title:{" "}
                      <span className="font-medium text-slate-800">
                        {p.project_name || p.title || "—"}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500">
                      Period:{" "}
                      <span className="font-medium">
                        {p.start_year && p.start_month
                          ? `${String(p.start_month).padStart(
                              2,
                              "0"
                            )}/${p.start_year}`
                          : p.start_date
                          ? formatDate(p.start_date)
                          : "—"}{" "}
                        —{" "}
                        {p.is_current
                          ? "Present"
                          : p.end_year && p.end_month
                          ? `${String(p.end_month).padStart(
                              2,
                              "0"
                            )}/${p.end_year}`
                          : p.end_date
                          ? formatDate(p.end_date)
                          : "—"}
                      </span>
                    </div>
                    <div className="mt-2 text-sm text-slate-600">
                      Summary:{" "}
                      <span className="font-medium">
                        {p.description || "—"}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      Role:{" "}
                      <span className="font-medium">{p.role || "—"}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <button
                      onClick={() => {
                        setModalType("project");
                        setEditing(p);
                        setModalOpen(true);
                      }}
                      className="p-2 rounded hover:bg-gray-100"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() =>
                        handleDelete("projects", p.id ?? p._id)
                      }
                      className="p-2 rounded hover:bg-gray-100 text-red-600"
                    >
                      <Trash size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card>
          <SectionHeader
            title="Languages"
            actions={
              <button
                onClick={() => {
                  setModalType("language");
                  setEditing({});
                  setModalOpen(true);
                }}
                className="flex items-center gap-2 px-3 py-1 bg-teal-600 text-white rounded text-sm"
              >
                <Plus size={14} /> Add
              </button>
            }
          />
          <div className="mt-4 space-y-2 grid grid-cols-1 sm:grid-cols-3 gap-3 ">
            {languages.length === 0 ? (
              <div className="text-sm text-slate-500">
                No languages listed.
              </div>
            ) : (
              languages.map((l) => (
                <div
                  key={l.id ?? l._id}
                  className="flex items-center justify-between border border-gray-100 rounded p-3"
                >
                  <div>
                    <div className="text-sm font-medium">
                      Language:{" "}
                      <span className="font-medium text-slate-800">
                        {l.language || l.name || "—"}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500">
                      Proficiency:{" "}
                      <span className="font-medium">
                        {l.proficiency || "—"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <button
                      onClick={() =>
                        handleDelete("languages", l.id ?? l._id)
                      }
                      className="p-2 rounded hover:bg-gray-100 text-red-600"
                    >
                      <Trash size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Security */}
        <Card>
          <SectionHeader
            title="Security"
            actions={
              <div className="text-sm text-slate-500">Change password</div>
            }
          />
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-slate-600 mb-1 block">
                Old password
              </label>
              <input
                type="password"
                placeholder="Old password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="border p-2 rounded w-full"
              />
            </div>
            <div>
              <label className="text-xs text-slate-600 mb-1 block">
                New password
              </label>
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
              onClick={handleChangePassword}
              disabled={changingPassword}
              className="px-4 py-2 bg-teal-600 text-white rounded"
            >
              {changingPassword ? "Changing..." : "Change password"}
            </button>
          </div>
        </Card>

        <div className="flex justify-end gap-3">
          <button
            onClick={() => {
              window.location.reload();
            }}
            className="px-4 py-2 bg-gray-100 rounded"
          >
            Reset
          </button>
          <button
            onClick={handleSaveProfile}
            disabled={savingProfile}
            className="px-4 py-2 bg-teal-600 text-white rounded"
          >
            {savingProfile ? "Saving..." : "Save changes"}
          </button>
        </div>
      </div>

      <Modal
        open={modalOpen}
        title={
          modalType
            ? `${
                editing && Object.keys(editing).length > 0 ? "Edit" : "Add"
              } ${
                modalType.charAt(0).toUpperCase() + modalType.slice(1)
              }`
            : ""
        }
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        footer={modalFooter}
      >
        {renderModalBody()}
      </Modal>
    </div>
  );
}

/* ---------------------------
   Forms (Employment updated with salary/previous_salary)
--------------------------- */

function EmploymentForm({ initial = {}, onSave, onCancel }) {
  const [local, setLocal] = useState({
    title: "",
    company: "",
    start: "",
    end: "",
    current: false,
    description: "",
    employment_type: "Full-time",
    salary: "", // ✅ local salary for previous_salary
    ...initialToLocalEmploymentHelper(initial),
  });

  useEffect(
    () =>
      setLocal({
        title: "",
        company: "",
        start: "",
        end: "",
        current: false,
        description: "",
        employment_type: "Full-time",
        salary: "",
        ...initialToLocalEmploymentHelper(initial),
      }),
    [initial]
  );

  const onStartChange = (val) => {
    setLocal((prev) => {
      const updated = { ...prev, start: val };
      if (updated.end && String(updated.end) < String(val)) {
        updated.end = val;
      }
      return updated;
    });
  };

  const onEndChange = (val) => {
    setLocal((prev) => {
      const updated = { ...prev, end: val };
      if (updated.start && updated.end && String(updated.end) < String(updated.start)) {
        updated.end = updated.start;
      }
      return updated;
    });
  };

  const onCurrentToggle = (checked) => {
    setLocal((prev) => ({ ...prev, current: checked, end: checked ? "" : prev.end }));
  };

  useEffect(() => {
    if (local.start && local.end && String(local.end) < String(local.start)) {
      setLocal((prev) => ({ ...prev, end: prev.start }));
    }
  }, []); // mount

  function save() {
    if (!local.company || !local.title) return;
    onSave(local);
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        <Row>
          <label className="text-xs text-slate-600 mb-1 block">Job Title</label>
          <input
            autoFocus
            value={local.title}
            onChange={(e) => setLocal({ ...local, title: e.target.value })}
            placeholder="Job title"
            className="w-full border p-2 rounded"
          />
        </Row>
        <Row>
          <label className="text-xs text-slate-600 mb-1 block">Company</label>
          <input
            value={local.company}
            onChange={(e) => setLocal({ ...local, company: e.target.value })}
            placeholder="Company"
            className="w-full border p-2 rounded"
          />
        </Row>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-slate-600 mb-1 block">
            Start (month & year)
          </label>
          <input
            type="month"
            value={local.start}
            onChange={(e) => onStartChange(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>
        <div>
          <label className="text-xs text-slate-600 mb-1 block">
            End (month & year)
          </label>
          {!local.current ? (
            <input
              type="month"
              value={local.end}
              min={local.start || undefined}
              onChange={(e) => onEndChange(e.target.value)}
              className="border p-2 rounded w-full"
            />
          ) : (
            <div className="flex items-center gap-2 text-sm text-slate-600">
              Present <Check size={14} className="text-teal-600" />
            </div>
          )}
        </div>
      </div>
      <Row>
        <label className="inline-flex items-center gap-2 mt-2">
          <input
            type="checkbox"
            checked={local.current}
            onChange={(e) => onCurrentToggle(e.target.checked)}
            className="w-4 h-4"
          />{" "}
          Current
        </label>
      </Row>

      <Row>
        <label className="text-xs text-slate-600 mb-1 block">Description</label>
        <textarea
          rows={4}
          value={local.description}
          onChange={(e) =>
            setLocal({
              ...local,
              description: e.target.value,
            })
          }
          className="w-full border p-2 rounded"
          placeholder="Describe responsibilities / achievements"
        />
      </Row>
      <div className="flex justify-end gap-2 mt-4">
        <button onClick={onCancel} className="px-4 py-2 bg-gray-100 rounded">
          Cancel
        </button>
        <button
          onClick={save}
          className="px-4 py-2 bg-teal-600 text-white rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
}

function EducationForm({ initial = {}, onSave, onCancel }) {
  const [local, setLocal] = useState({
    institution: "",
    course: "",
    specialization: "",
    fromMonth: "",
    toMonth: "",
    marks: "",
    ...initialToLocalEducationHelper(initial),
  });
  useEffect(
    () =>
      setLocal({
        institution: "",
        course: "",
        specialization: "",
        fromMonth: "",
        toMonth: "",
        marks: "",
        ...initialToLocalEducationHelper(initial),
      }),
    [initial]
  );

  const onFromChange = (val) => {
    setLocal((prev) => {
      const updated = { ...prev, fromMonth: val };
      if (updated.toMonth && String(updated.toMonth) < String(val)) {
        updated.toMonth = val;
      }
      return updated;
    });
  };

  const onToChange = (val) => {
    setLocal((prev) => {
      const updated = { ...prev, toMonth: val };
      if (
        updated.fromMonth &&
        updated.toMonth &&
        String(updated.toMonth) < String(updated.fromMonth)
      ) {
        updated.toMonth = updated.fromMonth;
      }
      return updated;
    });
  };

  useEffect(() => {
    if (
      local.fromMonth &&
      local.toMonth &&
      String(local.toMonth) < String(local.fromMonth)
    ) {
      setLocal((prev) => ({ ...prev, toMonth: prev.fromMonth }));
    }
  }, []);

  const save = () => {
    if (!local.institution || !local.course) return;
    onSave(local);
  };
  return (
    <div>
      <Row>
        <label className="text-xs text-slate-600 mb-1 block">Institution</label>
        <input
          autoFocus
          value={local.institution}
          onChange={(e) =>
            setLocal({
              ...local,
              institution: e.target.value,
            })
          }
          placeholder="Institution"
          className="w-full border p-2 rounded"
        />
      </Row>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-slate-600 mb-1 block">Course</label>
          <input
            value={local.course}
            onChange={(e) =>
              setLocal({
                ...local,
                course: e.target.value,
              })
            }
            placeholder="Course"
            className="w-full border p-2 rounded"
          />
        </div>
        <div>
          <label className="text-xs text-slate-600 mb-1 block">
            Specialization
          </label>
          <input
            value={local.specialization}
            onChange={(e) =>
              setLocal({
                ...local,
                specialization: e.target.value,
              })
            }
            placeholder="Specialization"
            className="w-full border p-2 rounded"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-3">
        <div>
          <label className="text-xs text-slate-600 mb-1 block">
            From (month & year)
          </label>
          <input
            type="month"
            value={local.fromMonth}
            onChange={(e) => onFromChange(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>
        <div>
          <label className="text-xs text-slate-600 mb-1 block">
            To (month & year)
          </label>
          <input
            type="month"
            value={local.toMonth}
            min={local.fromMonth || undefined}
            onChange={(e) => onToChange(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>
      </div>

      <Row>
        <label className="text-xs text-slate-600 mb-1 block">Marks / CGPA</label>
        <input
          value={local.marks}
          onChange={(e) =>
            setLocal({
              ...local,
              marks: e.target.value,
            })
          }
          placeholder="Marks / CGPA"
          className="w-full border p-2 rounded"
        />
      </Row>
      <div className="flex justify-end gap-2 mt-4">
        <button onClick={onCancel} className="px-4 py-2 bg-gray-100 rounded">
          Cancel
        </button>
        <button
          onClick={save}
          className="px-4 py-2 bg-teal-600 text-white rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
}

function ProjectForm({ initial = {}, onSave, onCancel }) {
  const [local, setLocal] = useState({
    title: "",
    url: "",
    from: "",
    to: "",
    details: "",
    role: "",
    skillsUsed: "",
    current: false,
    ...initialToLocalProjectHelper(initial),
  });
  useEffect(
    () =>
      setLocal({
        title: "",
        url: "",
        from: "",
        to: "",
        details: "",
        role: "",
        skillsUsed: "",
        current: false,
        ...initialToLocalProjectHelper(initial),
      }),
    [initial]
  );

  const onFromChange = (val) => {
    setLocal((prev) => {
      const updated = { ...prev, from: val };
      if (updated.to && String(updated.to) < String(val)) {
        updated.to = val;
      }
      return updated;
    });
  };

  const onToChange = (val) => {
    setLocal((prev) => {
      const updated = { ...prev, to: val };
      if (updated.from && updated.to && String(updated.to) < String(updated.from)) {
        updated.to = updated.from;
      }
      return updated;
    });
  };

  const onCurrentToggle = (checked) => {
    setLocal((prev) => ({ ...prev, current: checked, to: checked ? "" : prev.to }));
  };

  useEffect(() => {
    if (local.from && local.to && String(local.to) < String(local.from)) {
      setLocal((prev) => ({ ...prev, to: prev.from }));
    }
  }, []);

  const save = () => {
    if (!local.title) return;
    onSave(local);
  };
  return (
    <div>
      <Row>
        <label className="text-xs text-slate-600 mb-1 block">Project Title</label>
        <input
          autoFocus
          value={local.title}
          onChange={(e) =>
            setLocal({
              ...local,
              title: e.target.value,
            })
          }
          placeholder="Project title"
          className="w-full border p-2 rounded"
        />
      </Row>
      <Row>
        <label className="text-xs text-slate-600 mb-1 block">
          Summary / impact
        </label>
        <textarea
          rows={4}
          value={local.details}
          onChange={(e) =>
            setLocal({
              ...local,
              details: e.target.value,
            })
          }
          className="w-full border p-2 rounded"
          placeholder="Summary / impact"
        />
      </Row>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-slate-600 mb-1 block">From (date)</label>
          <input
            type="date"
            value={local.from}
            onChange={(e) => onFromChange(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>
        <div>
          <label className="text-xs text-slate-600 mb-1 block">To (date)</label>
          {!local.current ? (
            <input
              type="date"
              value={local.to}
              min={local.from || undefined}
              onChange={(e) => onToChange(e.target.value)}
              className="border p-2 rounded w-full"
            />
          ) : (
            <div className="flex items-center gap-2 text-sm text-slate-600">
              Present <Check size={14} className="text-teal-600" />
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-3">
        <div>
          <label className="text-xs text-slate-600 mb-1 block">Role</label>
          <input
            value={local.role}
            onChange={(e) =>
              setLocal({
                ...local,
                role: e.target.value,
              })
            }
            placeholder="Role"
            className="border p-2 rounded w-full"
          />
        </div>
        <div>
          <label className="text-xs text-slate-600 mb-1 block">
            Skills used
          </label>
          <input
            value={local.skillsUsed}
            onChange={(e) =>
              setLocal({
                ...local,
                skillsUsed: e.target.value,
              })
            }
            placeholder="Skills used"
            className="border p-2 rounded w-full"
          />
        </div>
      </div>

      <Row>
        <label className="inline-flex items-center gap-2 mt-2">
          <input
            type="checkbox"
            checked={local.current}
            onChange={(e) => onCurrentToggle(e.target.checked)}
            className="w-4 h-4"
          />{" "}
          Current
        </label>
      </Row>

      <div className="flex justify-end gap-2 mt-4">
        <button onClick={onCancel} className="px-4 py-2 bg-gray-100 rounded">
          Cancel
        </button>
        <button
          onClick={save}
          className="px-4 py-2 bg-teal-600 text-white rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
}

function LanguageForm({ initial = {}, onSave, onCancel, commonLanguages = [] }) {
  const [local, setLocal] = useState({
    name: "",
    read: false,
    write: false,
    speak: false,
    proficiency: "Basic",
    ...initialToLocalLanguageHelper(initial),
  });

  useEffect(
    () =>
      setLocal({
        name: "",
        read: false,
        write: false,
        speak: false,
        proficiency: "Basic",
        ...initialToLocalLanguageHelper(initial),
      }),
    [initial]
  );

  const [showList, setShowList] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowList(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const save = () => {
    if (!local.name) return;
    onSave(local);
  };
  return (
    <div>
      <Row ref={wrapperRef} className="relative">
        <label className="text-xs text-slate-600 mb-1 block">Language</label>
        <input
          autoFocus={false}
          value={local.name || ""}
          readOnly
          onClick={() => setShowList((s) => !s)}
          placeholder="Select language"
          className="w-full border p-2 rounded cursor-pointer bg-white"
        />
        {showList && (
          <ul
            className="absolute left-0 right-0 mt-1 bg-white border rounded shadow-md z-50 max-h-48 overflow-y-auto"
            role="listbox"
            aria-label="Languages"
          >
            {commonLanguages.slice(0, 2000).map((ln, i) => (
              <li
                key={`${ln}-${i}`}
                role="option"
                onClick={() => {
                  setLocal((prev) => ({ ...prev, name: ln }));
                  setShowList(false);
                }}
                className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
              >
                {ln}
              </li>
            ))}
          </ul>
        )}
      </Row>

      <Row>
        <label className="text-xs text-slate-600 mb-1 block">Proficiency</label>
        <select
          value={local.proficiency}
          onChange={(e) =>
            setLocal({
              ...local,
              proficiency: e.target.value,
            })
          }
          className="border p-2 rounded w-full"
        >
          <option>Basic</option>
          <option>Conversational</option>
          <option>Fluent</option>
          <option>Native</option>
        </select>
      </Row>

      <div className="flex justify-end gap-2 mt-4">
        <button onClick={onCancel} className="px-4 py-2 bg-gray-100 rounded">
          Cancel
        </button>
        <button
          onClick={save}
          className="px-4 py-2 bg-teal-600 text-white rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
}

/* Helpers for forms */

function initialToLocalEmploymentHelper(i) {
  return i
    ? {
        title: i.job_title ?? i.title,
        company: i.company,
        start:
          i.start_year && i.start_month
            ? `${i.start_year}-${String(i.start_month).padStart(2, "0")}`
            : i.start_year
            ? `${i.start_year}-01`
            : "",
        end:
          i.end_year && i.end_month
            ? `${i.end_year}-${String(i.end_month).padStart(2, "0")}`
            : i.end_year
            ? `${i.end_year}-01`
            : "",
        current: !!i.is_current,
        description: i.description ?? "",
        salary: i.previous_salary ?? "", // ✅ map into local.salary
      }
    : {};
}

function initialToLocalEducationHelper(i) {
  return i
    ? {
        institution: i.institution,
        course: i.course,
        specialization: i.specialization,
        fromMonth: i.start_year ? `${i.start_year}-01` : "",
        toMonth: i.end_year ? `${i.end_year}-01` : "",
        marks: i.marks ?? "",
      }
    : {};
}

function initialToLocalProjectHelper(i) {
  return i
    ? {
        title: i.project_name ?? i.title,
        details: i.description ?? "",
        from:
          i.start_year && i.start_month
            ? `${i.start_year}-${String(i.start_month).padStart(2, "0")}-01`
            : i.start_year
            ? `${i.start_year}-01-01`
            : "",
        to:
          i.end_year && i.end_month
            ? `${i.end_year}-${String(i.end_month).padStart(2, "0")}-01`
            : i.end_year
            ? `${i.end_year}-01-01`
            : "",
        current: !!i.is_current,
        role: i.role ?? "",
        url: i.url ?? "",
      }
    : {};
}

function initialToLocalLanguageHelper(i) {
  return i
    ? {
        name: i.language ?? i.name,
        proficiency: i.proficiency ?? "Basic",
        read: i.read ?? false,
        write: i.write ?? false,
        speak: i.speak ?? false,
      }
    : {};
}
