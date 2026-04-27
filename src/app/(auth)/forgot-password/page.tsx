// app/(auth)/forgot-password/page.tsx
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { AuthCard } from "@/components/AuthCard";
import api from "@/lib/api";
import {
  ForgotPasswordInput,
  forgotPasswordSchema,
} from "@/lib/validation/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function ForgotPasswordPage() {
  const [sentEmail, setSentEmail] = useState("");
  const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordInput) => {
    setApiError("");
    try {
      await api.post("/auth/forgot-password", data);
      setSentEmail(data.email);
    } catch (err: any) {
      setApiError(err?.response?.data?.message || "Failed to send reset link.");
    }
  };

  if (sentEmail) {
    return (
      <AuthCard title="Check your email">
        <div className="email-sent-state">
          <div className="email-icon">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--success)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </div>
          <p className="email-desc">
            We sent a password reset link to <strong>{sentEmail}</strong>. Check
            your inbox and follow the instructions.
          </p>
          <div className="email-actions">
            <button
              className="btn btn-secondary"
              style={{ width: "auto" }}
              onClick={() => setSentEmail("")}
            >
              Use a different email
            </button>
            <Link
              href="/login"
              className="btn btn-ghost"
              style={{ width: "auto" }}
            >
              Back to sign in
            </Link>
          </div>
        </div>
        <style>{`
          .email-sent-state { display: flex; flex-direction: column; gap: 1rem; }
          .email-icon { width: 48px; height: 48px; border-radius: 50%; background: var(--success-bg); border: 0.5px solid var(--success-border); display: flex; align-items: center; justify-content: center; }
          .email-desc { font-size: 14px; color: var(--text-muted); line-height: 1.6; }
          .email-desc strong { color: var(--text); font-weight: 500; }
          .email-actions { display: flex; gap: 8px; flex-wrap: wrap; }
        `}</style>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Reset your password"
      description="Enter your email and we'll send you a reset link."
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        noValidate
      >
        {apiError && <div className="alert alert-danger">{apiError}</div>}

        <div className="field">
          <label htmlFor="fp-email">Email address</label>
          <input
            id="fp-email"
            type="email"
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email && (
            <span className="field-error">{errors.email.message}</span>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
          style={{ marginTop: "0.25rem" }}
        >
          {isSubmitting ? "Sending…" : "Send reset link"}
        </button>
      </form>

      <p
        style={{
          marginTop: "1.25rem",
          textAlign: "center",
          fontSize: "13px",
          paddingTop: "1.25rem",
          borderTop: "0.5px solid var(--border)",
        }}
      >
        <Link
          href="/login"
          style={{
            color: "var(--text-muted)",
            textDecoration: "none",
            borderBottom: "0.5px solid var(--border-strong)",
            paddingBottom: "1px",
          }}
        >
          ← Back to sign in
        </Link>
      </p>
    </AuthCard>
  );
}
