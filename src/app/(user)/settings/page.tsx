// app/(user)/settings/page.tsx
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import api from "@/lib/api";
import {
  ChangePasswordInput,
  changePasswordSchema,
} from "@/lib/validation/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

type SettingsTab = "security" | "profile" | "notifications";

const tabs: { id: SettingsTab; label: string; icon: React.ReactNode }[] = [
  {
    id: "security",
    label: "Security",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
  },
  {
    id: "profile",
    label: "Profile",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 01-3.46 0" />
      </svg>
    ),
  },
];

function SecuritySection() {
  const [apiMessage, setApiMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
  });

  const onSubmit = async (data: ChangePasswordInput) => {
    setApiMessage(null);
    try {
      await api.post("/auth/change-password", {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      });
      setApiMessage({
        type: "success",
        text: "Password updated successfully.",
      });
      reset();
    } catch (err: any) {
      setApiMessage({
        type: "error",
        text: err.response?.data?.message || "Update failed.",
      });
    }
  };

  return (
    <div className="settings-content">
      <div className="settings-block">
        <div className="settings-block-header">
          <h2 className="settings-block-title">Change password</h2>
          <p className="settings-block-desc">
            You&apos;ll need to enter your current password to confirm changes.
          </p>
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          noValidate
        >
          {apiMessage && (
            <div
              className={`alert ${apiMessage.type === "success" ? "alert-success" : "alert-danger"}`}
            >
              {apiMessage.text}
            </div>
          )}
          <div className="field">
            <label htmlFor="cur-pass">Current password</label>
            <input
              id="cur-pass"
              type="password"
              placeholder="••••••••"
              {...register("currentPassword")}
            />
            {errors.currentPassword && (
              <span className="field-error">
                {errors.currentPassword.message}
              </span>
            )}
          </div>
          <div className="field">
            <label htmlFor="new-pass">New password</label>
            <input
              id="new-pass"
              type="password"
              placeholder="••••••••"
              {...register("newPassword")}
            />
            {errors.newPassword && (
              <span className="field-error">{errors.newPassword.message}</span>
            )}
          </div>
          <div className="field">
            <label htmlFor="conf-pass">Confirm new password</label>
            <input
              id="conf-pass"
              type="password"
              placeholder="••••••••"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <span className="field-error">
                {errors.confirmPassword.message}
              </span>
            )}
          </div>
          <div style={{ paddingTop: "0.25rem" }}>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: "auto" }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Updating…" : "Update password"}
            </button>
          </div>
        </form>
      </div>

      <div className="settings-block settings-block-danger">
        <div className="settings-block-header">
          <h2
            className="settings-block-title"
            style={{ color: "var(--danger)" }}
          >
            Danger zone
          </h2>
          <p className="settings-block-desc">
            Once you delete your account, there is no going back. All your data
            will be permanently removed.
          </p>
        </div>
        <button className="btn btn-danger" style={{ width: "auto" }}>
          Delete account
        </button>
      </div>
    </div>
  );
}

function PlaceholderSection({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="settings-content">
      <div className="settings-block">
        <div className="settings-block-header">
          <h2 className="settings-block-title">{title}</h2>
          <p className="settings-block-desc">{desc}</p>
        </div>
        <div
          style={{
            padding: "2rem",
            textAlign: "center",
            background: "var(--bg-muted)",
            borderRadius: "var(--radius)",
            border: "0.5px dashed var(--border-strong)",
          }}
        >
          <p style={{ fontSize: 13, color: "var(--text-hint)" }}>Coming soon</p>
        </div>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("security");

  return (
    <div className="settings-page">
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-desc">Manage your account preferences.</p>
      </div>

      <div className="settings-layout">
        {/* Settings sidebar */}
        <nav className="settings-nav">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`settings-nav-item ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="settings-nav-icon">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Content */}
        <div className="settings-body">
          {activeTab === "security" && <SecuritySection />}
          {activeTab === "profile" && (
            <PlaceholderSection
              title="Profile"
              desc="Update your name, avatar, and public information."
            />
          )}
          {activeTab === "notifications" && (
            <PlaceholderSection
              title="Notifications"
              desc="Choose what you'd like to be notified about."
            />
          )}
        </div>
      </div>

      <style>{`
        .settings-page { max-width: 760px; }
        .page-header { margin-bottom: 1.75rem; }
        .page-title { font-size: 22px; font-weight: 500; color: var(--text); letter-spacing: -0.02em; margin-bottom: 2px; }
        .page-desc { font-size: 14px; color: var(--text-muted); }
        .settings-layout { display: flex; gap: 2rem; align-items: flex-start; }
        .settings-nav { display: flex; flex-direction: column; gap: 1px; width: 180px; flex-shrink: 0; }
        .settings-nav-item {
          display: flex; align-items: center; gap: 9px;
          padding: 8px 10px; border-radius: var(--radius-sm);
          font-size: 14px; color: var(--text-muted);
          background: none; border: none; cursor: pointer; text-align: left;
          transition: background 0.12s, color 0.12s; width: 100%;
        }
        .settings-nav-item:hover { background: var(--bg-muted); color: var(--text); }
        .settings-nav-item.active { background: var(--bg-muted); color: var(--text); font-weight: 500; }
        .settings-nav-icon { display: flex; align-items: center; flex-shrink: 0; }
        .settings-body { flex: 1; min-width: 0; }
        .settings-content { display: flex; flex-direction: column; gap: 1rem; }
        .settings-block {
          background: var(--bg); border: 0.5px solid var(--border);
          border-radius: var(--radius-lg); padding: 1.5rem;
        }
        .settings-block-danger { border-color: var(--danger-border); }
        .settings-block-header { margin-bottom: 1.25rem; padding-bottom: 1rem; border-bottom: 0.5px solid var(--border); }
        .settings-block-title { font-size: 15px; font-weight: 500; color: var(--text); margin-bottom: 3px; }
        .settings-block-desc { font-size: 13px; color: var(--text-muted); line-height: 1.55; }
        @media (max-width: 600px) {
          .settings-layout { flex-direction: column; }
          .settings-nav { flex-direction: row; width: 100%; overflow-x: auto; }
          .settings-nav-item { white-space: nowrap; }
        }
      `}</style>
    </div>
  );
}
