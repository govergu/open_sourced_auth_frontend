// app/(auth)/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authentication",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="auth-layout">
      <div className="auth-logo">
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="28" height="28" rx="8" fill="#111110" />
          <path
            d="M8 20L14 8L20 20"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 16H18"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <span>GoverGu</span>
      </div>
      <main className="auth-main">{children}</main>
      <footer className="auth-footer">
        <p>© 2025 GoverGu. All rights reserved.</p>
        <div className="auth-footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Help</a>
        </div>
      </footer>
      <style>{`
        .auth-layout {
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
          background: var(--bg-subtle);
        }
        .auth-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 20px 28px;
          font-size: 15px;
          font-weight: 500;
          color: var(--text);
          text-decoration: none;
        }
        .auth-main {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1rem;
        }
        .auth-footer {
          padding: 20px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 12px;
          color: var(--text-hint);
          border-top: 0.5px solid var(--border);
        }
        .auth-footer-links {
          display: flex;
          gap: 16px;
        }
        .auth-footer-links a {
          color: var(--text-hint);
          text-decoration: none;
          transition: color 0.15s;
        }
        .auth-footer-links a:hover {
          color: var(--text-muted);
        }
        @media (max-width: 480px) {
          .auth-footer {
            flex-direction: column;
            gap: 8px;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
}
