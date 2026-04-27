// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div className="home">
      {/* ── Navbar ── */}
      <nav className="home-nav">
        <div className="nav-logo">
          <svg
            width="24"
            height="24"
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
        <div className="nav-right">
          <a href="#features" className="nav-link">
            Features
          </a>
          <Link href="/login" className="btn btn-nav-outline">
            Sign in
          </Link>
          <Link href="/register" className="btn btn-nav-solid">
            Get started
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Open source · MIT licensed
        </div>
        <h1 className="hero-title">
          Auth that just
          <br />
          works, out of the box
        </h1>
        <p className="hero-desc">
          A production-ready authentication starter for Next.js. Login,
          register, email verification, roles, and more — all wired up and ready
          to ship.
        </p>
        <div className="hero-actions">
          <Link href="/dashboard" className="btn btn-hero-primary">
            Go to dashboard
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link href="/login" className="btn btn-hero-secondary">
            Sign in
          </Link>
        </div>
        <div className="hero-meta">
          {[
            "JWT + httpOnly cookies",
            "Role-based access",
            "Email verification",
          ].map((item, i) => (
            <span key={item} className="hero-meta-group">
              {i > 0 && <span className="meta-divider" />}
              <span className="hero-meta-item">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {item}
              </span>
            </span>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="features" id="features">
        <p className="features-label">What&apos;s included</p>
        <div className="feature-grid">
          {FEATURES.map((f) => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Stack ── */}
      <div className="stack-bar">
        {STACK.map((s) => (
          <span key={s.label} className="stack-pill">
            <span className="stack-dot" style={{ background: s.color }} />
            {s.label}
          </span>
        ))}
      </div>

      <style>{`
        .home {
          min-height: 100dvh;
          background: var(--bg-subtle);
          font-family: var(--font);
        }

        /* ── Nav ── */
        .home-nav {
          position: sticky;
          top: 0;
          z-index: 10;
          background: var(--bg);
          border-bottom: 0.5px solid var(--border);
          height: 56px;
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 14px;
          font-weight: 500;
          color: var(--text);
          text-decoration: none;
        }
        .nav-right {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .nav-link {
          font-size: 14px;
          color: var(--text-muted);
          text-decoration: none;
          padding: 6px 10px;
          border-radius: var(--radius-sm);
          transition: background 0.12s, color 0.12s;
        }
        .nav-link:hover {
          background: var(--bg-muted);
          color: var(--text);
        }
        .btn-nav-outline {
          font-size: 14px;
          font-weight: 500;
          padding: 7px 16px;
          border-radius: var(--radius-sm);
          background: none;
          color: var(--text);
          border: 0.5px solid var(--border-strong);
          text-decoration: none;
          transition: background 0.12s;
        }
        .btn-nav-outline:hover { background: var(--bg-muted); }
        .btn-nav-solid {
          font-size: 14px;
          font-weight: 500;
          padding: 7px 16px;
          border-radius: var(--radius-sm);
          background: var(--text);
          color: var(--bg);
          border: none;
          text-decoration: none;
          transition: opacity 0.12s;
        }
        .btn-nav-solid:hover { opacity: 0.85; }

        /* ── Hero ── */
        .hero {
          padding: 5rem 2rem 4rem;
          text-align: center;
          max-width: 680px;
          margin: 0 auto;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: var(--bg);
          border: 0.5px solid var(--border-strong);
          border-radius: 99px;
          padding: 4px 14px;
          font-size: 12px;
          font-weight: 500;
          color: var(--text-muted);
          margin-bottom: 1.75rem;
        }
        .hero-badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #22c55e;
          flex-shrink: 0;
        }
        .hero-title {
          font-size: clamp(28px, 5vw, 42px);
          font-weight: 500;
          color: var(--text);
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin-bottom: 1.25rem;
        }
        .hero-desc {
          font-size: 16px;
          color: var(--text-muted);
          line-height: 1.7;
          margin-bottom: 2.25rem;
          max-width: 480px;
          margin-left: auto;
          margin-right: auto;
        }
        .hero-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 2rem;
        }
        .btn-hero-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--text);
          color: var(--bg);
          border: none;
          padding: 11px 24px;
          border-radius: var(--radius);
          font-size: 15px;
          font-weight: 500;
          text-decoration: none;
          transition: opacity 0.15s;
          font-family: var(--font);
          cursor: pointer;
        }
        .btn-hero-primary:hover { opacity: 0.85; }
        .btn-hero-secondary {
          display: inline-flex;
          align-items: center;
          background: var(--bg);
          color: var(--text);
          border: 0.5px solid var(--border-strong);
          padding: 11px 24px;
          border-radius: var(--radius);
          font-size: 15px;
          font-weight: 500;
          text-decoration: none;
          transition: background 0.15s;
          font-family: var(--font);
          cursor: pointer;
        }
        .btn-hero-secondary:hover { background: var(--bg-muted); }
        .hero-meta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0;
          flex-wrap: wrap;
          row-gap: 8px;
        }
        .hero-meta-group {
          display: flex;
          align-items: center;
        }
        .hero-meta-item {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          color: var(--text-muted);
          padding: 0 14px;
        }
        .meta-divider {
          width: 1px;
          height: 14px;
          background: var(--border-strong);
          flex-shrink: 0;
        }

        /* ── Features ── */
        .features {
          padding: 0 2rem 3.5rem;
          max-width: 860px;
          margin: 0 auto;
        }
        .features-label {
          font-size: 12px;
          font-weight: 500;
          color: var(--text-hint);
          text-transform: uppercase;
          letter-spacing: 0.07em;
          text-align: center;
          margin-bottom: 1.25rem;
        }
        .feature-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
        }
        .feature-card {
          background: var(--bg);
          border: 0.5px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 1.25rem;
        }
        .feature-icon {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          background: var(--bg-muted);
          border: 0.5px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
          color: var(--text-muted);
        }
        .feature-title {
          font-size: 14px;
          font-weight: 500;
          color: var(--text);
          margin-bottom: 5px;
        }
        .feature-desc {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.55;
        }
        .feature-desc code {
          font-size: 12px;
          background: var(--bg-muted);
          padding: 1px 5px;
          border-radius: 4px;
          font-family: var(--font-mono, monospace);
        }

        /* ── Stack ── */
        .stack-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          flex-wrap: wrap;
          padding: 1rem 2rem 3.5rem;
        }
        .stack-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--bg);
          border: 0.5px solid var(--border);
          border-radius: 99px;
          padding: 5px 13px;
          font-size: 12px;
          color: var(--text-muted);
          font-weight: 500;
        }
        .stack-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        @media (max-width: 640px) {
          .home-nav { padding: 0 1rem; }
          .nav-link { display: none; }
          .hero { padding: 3rem 1.25rem 2.5rem; }
          .feature-grid { grid-template-columns: 1fr 1fr; }
          .hero-meta-item { font-size: 12px; padding: 0 10px; }
        }
        @media (max-width: 480px) {
          .feature-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

const FEATURES = [
  {
    title: "Full auth flow",
    desc: "Login, register, forgot password, reset password, and email verification — all complete.",
    icon: (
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
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
  },
  {
    title: "Role-based access",
    desc: (
      <>
        Buyer, seller, admin, superadmin roles with <code>RoleGuard</code> and
        middleware protection.
      </>
    ),
    icon: (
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
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "Token refresh",
    desc: "Axios interceptor silently refreshes expired access tokens without interrupting the user.",
    icon: (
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
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
      </svg>
    ),
  },
  {
    title: "Security headers",
    desc: (
      <>
        X-Frame-Options, CSP, Referrer-Policy and more configured in{" "}
        <code>next.config.ts</code>.
      </>
    ),
    icon: (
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
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    title: "Zod validation",
    desc: "All forms validated client-side with Zod schemas and React Hook Form, with inline error messages.",
    icon: (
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
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: "Auth context",
    desc: (
      <>
        Global user state via React Context with <code>useAuth</code> hook for
        login, logout, and user data.
      </>
    ),
    icon: (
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
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
];

const STACK = [
  { label: "TypeScript", color: "#3178c6" },
  { label: "Next.js 15", color: "#111110" },
  { label: "Zod", color: "#e44d26" },
  { label: "React Hook Form", color: "#5b21b6" },
  { label: "Axios", color: "#1d6fa5" },
  { label: "Tailwind CSS", color: "#06b6d4" },
];
