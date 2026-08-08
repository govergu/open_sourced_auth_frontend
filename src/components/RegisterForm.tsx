// components/auth/RegisterForm.tsx
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { registerUser } from "@/lib/auth.api";
import { RegisterInput, registerSchema } from "@/lib/validation/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AuthCard } from "./AuthCard";

function getPasswordStrength(password: string): {
  score: number;
  label: string;
  color: string;
} {
  if (!password) return { score: 0, label: "", color: "transparent" };
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (score <= 2) return { score, label: "Weak", color: "var(--danger)" };
  if (score <= 3) return { score, label: "Fair", color: "#d97706" };
  return { score, label: "Strong", color: "var(--success)" };
}

export default function RegisterForm() {
  const [isSent, setIsSent] = useState(false);
  const [apiError, setApiError] = useState("");
  const [passwordValue, setPasswordValue] = useState("");
  // const [selectedRole, setSelectedRole] = useState<"buyer" | "seller">("buyer");

  const {
    register,
    handleSubmit,
    // setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const strength = getPasswordStrength(passwordValue);

  const onSubmit = async (formData: RegisterInput) => {
    setApiError("");
    try {
      console.log(formData);
      await registerUser(formData);

      setIsSent(true);
    } catch (err: any) {
      setApiError(
        err.response?.data?.message || "Registration failed. Try again.",
      );
    }
  };

  if (isSent) {
    return (
      <AuthCard title="Check your email">
        <div className="verify-sent">
          <div className="verify-icon-wrap">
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
          <p className="verify-text">
            A verification link has been sent to your email. Click the link to
            activate your account.
          </p>
          <Link
            href="/login"
            className="btn btn-secondary"
            style={{
              display: "inline-flex",
              width: "auto",
              marginTop: "0.5rem",
            }}
          >
            Back to sign in
          </Link>
        </div>
        <style>{`
          .verify-sent { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 1rem; }
          .verify-icon-wrap { width: 48px; height: 48px; border-radius: 50%; background: var(--success-bg); border: 0.5px solid var(--success-border); display: flex; align-items: center; justify-content: center; }
          .verify-text { font-size: 14px; color: var(--text-muted); line-height: 1.6; }
        `}</style>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Create an account"
      description="Fill in your details to get started."
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        noValidate
      >
        {apiError && <div className="alert alert-danger">{apiError}</div>}

        <div className="field">
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            type="text"
            placeholder="Alex Johnson"
            {...register("name")}
          />
          {errors.name && (
            <span className="field-error">{errors.name.message}</span>
          )}
        </div>

        <div className="field">
          <label htmlFor="reg-email">Email address</label>
          <input
            id="reg-email"
            type="email"
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email && (
            <span className="field-error">{errors.email.message}</span>
          )}
        </div>

        <div className="field">
          <label htmlFor="reg-password">Password</label>
          <input
            id="reg-password"
            type="password"
            placeholder="••••••••"
            {...register("password", {
              onChange: (e) => setPasswordValue(e.target.value),
            })}
          />
          {passwordValue && (
            <div className="pass-strength">
              <div className="pass-bars">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="pass-bar"
                    style={{
                      background:
                        i <= strength.score ? strength.color : "var(--border)",
                    }}
                  />
                ))}
              </div>
              <span className="pass-label" style={{ color: strength.color }}>
                {strength.label}
              </span>
            </div>
          )}
          {errors.password && (
            <span className="field-error">{errors.password.message}</span>
          )}
        </div>

        {/* <div className="field">
          <label>I want to</label>
          <div className="role-picker">
            {(["buyer", "seller"] as const).map((role) => (
              <button
                key={role}
                type="button"
                className={`role-option ${selectedRole === role ? "selected" : ""}`}
                onClick={() => {
                  setSelectedRole(role);
                  setValue("role", role);
                }}
              >
                <span className="role-icon">
                  {role === "buyer" ? (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 01-8 0" />
                    </svg>
                  ) : (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="3" width="20" height="14" rx="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                  )}
                </span>
                <span className="role-name">
                  {role === "buyer" ? "Buy" : "Sell"}
                </span>
                <span className="role-desc">
                  {role === "buyer"
                    ? "Browse & purchase"
                    : "List & manage items"}
                </span>
              </button>
            ))}
          </div>
          {errors.role && (
            <span className="field-error">{errors.role.message}</span>
          )}
        </div> */}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
          style={{ marginTop: "0.25rem" }}
        >
          {isSubmitting ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="auth-footer-text">
        Already have an account?{" "}
        <Link href="/login" className="auth-link">
          Sign in
        </Link>
      </p>

      <style>{`
        .pass-strength { margin-top: 6px; display: flex; flex-direction: column; gap: 4px; }
        .pass-bars { display: flex; gap: 3px; }
        .pass-bar { height: 3px; flex: 1; border-radius: 2px; transition: background 0.2s; }
        .pass-label { font-size: 11px; font-weight: 500; }
        .role-picker { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .role-option {
          display: flex; flex-direction: column; align-items: flex-start; gap: 3px;
          padding: 12px; border: 0.5px solid var(--border-strong); border-radius: var(--radius);
          background: var(--bg); cursor: pointer; text-align: left; transition: all 0.15s;
        }
        .role-option:hover { background: var(--bg-muted); }
        .role-option.selected { border-color: var(--text); background: var(--bg-subtle); }
        .role-icon { color: var(--text-muted); margin-bottom: 4px; }
        .role-option.selected .role-icon { color: var(--text); }
        .role-name { font-size: 13px; font-weight: 500; color: var(--text); }
        .role-desc { font-size: 12px; color: var(--text-hint); }
        .auth-link { color: var(--text); font-weight: 500; text-decoration: none; border-bottom: 0.5px solid var(--border-strong); padding-bottom: 1px; }
        .auth-link:hover { border-color: var(--text); }
        .auth-footer-text { margin-top: 1.25rem; text-align: center; font-size: 13px; color: var(--text-muted); padding-top: 1.25rem; border-top: 0.5px solid var(--border); }
      `}</style>
    </AuthCard>
  );
}
