// components/auth/LoginForm.tsx
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useAuth } from "@/hooks/useAuth";
import { loginUser } from "@/lib/auth.api";
import { LoginInput, loginSchema } from "@/lib/validation/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AuthCard } from "./AuthCard";

export default function LoginForm() {
  const { login } = useAuth();
  const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (formData: LoginInput) => {
    setApiError("");
    try {
      const res = await loginUser(formData);
      login(res.data.data.user);
    } catch (err: any) {
      setApiError(err.response?.data?.message || "Invalid email or password.");
    }
  };

  return (
    <AuthCard
      title="Welcome back"
      description="Sign in to your account to continue."
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        noValidate
      >
        {apiError && <div className="alert alert-danger">{apiError}</div>}

        <div className="field">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email && (
            <span className="field-error">{errors.email.message}</span>
          )}
        </div>

        <div className="field">
          <div className="label-row">
            <label htmlFor="password">Password</label>
            <Link href="/forgot-password" className="auth-link-sm">
              Forgot password?
            </Link>
          </div>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            {...register("password")}
          />
          {errors.password && (
            <span className="field-error">{errors.password.message}</span>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
          style={{ marginTop: "0.25rem" }}
        >
          {isSubmitting ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <p className="auth-footer-text">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="auth-link">
          Register
        </Link>
      </p>

      <style>{`
        .auth-link-sm {
          font-size: 13px;
          color: var(--text-muted);
          text-decoration: none;
          border-bottom: 0.5px solid var(--border-strong);
          padding-bottom: 1px;
          transition: color 0.15s;
        }
        .auth-link-sm:hover { color: var(--text); }
        .auth-link {
          color: var(--text);
          font-weight: 500;
          text-decoration: none;
          border-bottom: 0.5px solid var(--border-strong);
          padding-bottom: 1px;
        }
        .auth-link:hover { border-color: var(--text); }
        .auth-footer-text {
          margin-top: 1.25rem;
          text-align: center;
          font-size: 13px;
          color: var(--text-muted);
          padding-top: 1.25rem;
          border-top: 0.5px solid var(--border);
        }
      `}</style>
    </AuthCard>
  );
}
