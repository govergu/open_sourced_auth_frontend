// app/(auth)/verify-email/[token]/page.tsx
"use client";

import api from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AuthCard } from "@/components/AuthCard";

type Status = "verifying" | "success" | "error";

export default function VerifyEmailPage() {
  const { token } = useParams();
  const { login } = useAuth();
  const [status, setStatus] = useState<Status>("verifying");

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await api.get(`/auth/verify-email?token=${token}`);
        login(res.data.data.user);
        setStatus("success");
      } catch {
        setStatus("error");
      }
    };
    if (token) verify();
  }, [token, login]);

  return (
    <AuthCard
      title={
        status === "verifying"
          ? "Verifying your email…"
          : status === "success"
            ? "Email verified"
            : "Verification failed"
      }
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
          textAlign: "center",
        }}
      >
        {status === "verifying" && (
          <>
            <div className="spinner" />
            <p style={{ fontSize: 14, color: "var(--text-muted)" }}>
              Hang tight, we&apos;re confirming your email address.
            </p>
          </>
        )}

        {status === "success" && (
          <>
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
              Your email has been verified. You&apos;re being redirected to your
              dashboard.
            </p>
          </>
        )}

        {status === "error" && (
          <>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background: "var(--danger-bg)",
                border: "0.5px solid var(--danger-border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--danger)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </div>
            <p
              style={{
                fontSize: 14,
                color: "var(--text-muted)",
                lineHeight: 1.6,
              }}
            >
              This link may be expired or invalid. Request a new verification
              email from your account settings.
            </p>
            <Link
              href="/login"
              className="btn btn-secondary"
              style={{ width: "auto" }}
            >
              Back to sign in
            </Link>
          </>
        )}
      </div>

      <style>{`
        .spinner {
          width: 36px; height: 36px;
          border: 2px solid var(--border);
          border-top-color: var(--text);
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </AuthCard>
  );
}
