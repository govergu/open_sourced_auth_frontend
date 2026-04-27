// app/(auth)/reset-password/[token]/page.tsx
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { AuthCard } from "@/components/AuthCard";
import api from "@/lib/api";
import {
  ResetPasswordInput,
  resetPasswordSchema,
} from "@/lib/validation/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
export default function ResetPasswordPage() {
  const { token } = useParams();
  const router = useRouter();
  const [apiError, setApiError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordInput) => {
    setApiError("");
    try {
      await api.post(`/auth/reset-password?token=${token}`, {
        newPassword: data.newPassword,
      });
      setIsSuccess(true);
    } catch (err: any) {
      setApiError(
        err?.response?.data?.message ||
          "Reset failed. The link may have expired.",
      );
    }
  };

  if (isSuccess) {
    return (
      <AuthCard title="Password updated">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              background: "var(--success-bg)",
              border: "0.5px solid var(--success-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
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
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <p
            style={{
              fontSize: 14,
              color: "var(--text-muted)",
              lineHeight: 1.6,
            }}
          >
            Your password has been reset successfully. You can now sign in with
            your new password.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => router.push("/login")}
          >
            Sign in
          </button>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Set a new password"
      description="Your new password must be at least 6 characters with one uppercase letter and one number."
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        noValidate
      >
        {apiError && <div className="alert alert-danger">{apiError}</div>}

        <div className="field">
          <label htmlFor="new-password">New password</label>
          <input
            id="new-password"
            type="password"
            placeholder="••••••••"
            {...register("newPassword")}
          />
          {errors.newPassword && (
            <span className="field-error">{errors.newPassword.message}</span>
          )}
        </div>

        <div className="field">
          <label htmlFor="confirm-password">Confirm new password</label>
          <input
            id="confirm-password"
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

        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
          style={{ marginTop: "0.25rem" }}
        >
          {isSubmitting ? "Resetting…" : "Reset password"}
        </button>

        <Link
          href="/login"
          style={{
            textAlign: "center",
            fontSize: 13,
            color: "var(--text-hint)",
            textDecoration: "none",
          }}
        >
          ← Back to sign in
        </Link>
      </form>
    </AuthCard>
  );
}
