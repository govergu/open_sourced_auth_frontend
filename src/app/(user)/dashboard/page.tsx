// app/(user)/dashboard/page.tsx
"use client";

import { useAuth } from "@/hooks/useAuth";

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="dashboard">
      {/* Page header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-desc">Welcome back, {user.name.split(" ")[0]}.</p>
        </div>
        <div className="user-chip">
          <div className="chip-avatar">{getInitials(user.name)}</div>
          <div>
            <div className="chip-name">{user.name}</div>
            <div className="chip-email">{user.email}</div>
          </div>
        </div>
      </div>

      {/* Metric cards */}
      <div className="metric-grid">
        <div className="metric-card">
          <span className="metric-label">Reputation</span>
          <span className="metric-value">4.8</span>
          <span className="metric-sub">Top 12% of {user.role}s</span>
        </div>
        <div className="metric-card">
          <span className="metric-label">Verified</span>
          <span className="metric-value">
            {user.verified ? (
              <span className="badge badge-success">Yes</span>
            ) : (
              <span className="badge badge-muted">No</span>
            )}
          </span>
          <span className="metric-sub">Email confirmed</span>
        </div>
        <div className="metric-card">
          <span className="metric-label">Role</span>
          <span
            className="metric-value"
            style={{ fontSize: 16, textTransform: "capitalize", marginTop: 4 }}
          >
            {user.role}
          </span>
          <span className="metric-sub">Account type</span>
        </div>
      </div>

      {/* Activity */}
      <div className="section-heading">Recent activity</div>
      <div className="activity-card">
        {[
          {
            color: "var(--success)",
            text: "Password changed successfully",
            time: "2h ago",
          },
          {
            color: "var(--info)",
            text: "Logged in from Chrome, Kathmandu",
            time: "3h ago",
          },
          {
            color: "var(--info)",
            text: "Email address verified",
            time: "1d ago",
          },
          {
            color: "var(--text-hint)",
            text: "Account created",
            time: "1d ago",
          },
        ].map((item, i) => (
          <div key={i} className="activity-item">
            <div className="activity-dot" style={{ background: item.color }} />
            <span className="activity-text">{item.text}</span>
            <span className="activity-time">{item.time}</span>
          </div>
        ))}
      </div>

      <style>{`
        .dashboard { max-width: 720px; }
        .page-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; margin-bottom: 1.75rem; flex-wrap: wrap; }
        .page-title { font-size: 22px; font-weight: 500; color: var(--text); letter-spacing: -0.02em; margin-bottom: 2px; }
        .page-desc { font-size: 14px; color: var(--text-muted); }
        .user-chip { display: flex; align-items: center; gap: 10px; background: var(--bg); border: 0.5px solid var(--border); border-radius: var(--radius); padding: 10px 14px; }
        .chip-avatar { width: 32px; height: 32px; border-radius: 50%; background: var(--bg-muted); border: 0.5px solid var(--border-strong); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 500; color: var(--text-muted); flex-shrink: 0; }
        .chip-name { font-size: 13px; font-weight: 500; color: var(--text); }
        .chip-email { font-size: 12px; color: var(--text-hint); }
        .metric-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-bottom: 1.75rem; }
        .metric-card { background: var(--bg-muted); border-radius: var(--radius); padding: 1rem; display: flex; flex-direction: column; gap: 4px; }
        .metric-label { font-size: 12px; color: var(--text-muted); }
        .metric-value { font-size: 22px; font-weight: 500; color: var(--text); line-height: 1.2; }
        .metric-sub { font-size: 12px; color: var(--text-hint); }
        .section-heading { font-size: 13px; font-weight: 500; color: var(--text-muted); margin-bottom: 10px; }
        .activity-card { background: var(--bg); border: 0.5px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; }
        .activity-item { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-bottom: 0.5px solid var(--border); }
        .activity-item:last-child { border-bottom: none; }
        .activity-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
        .activity-text { font-size: 13px; color: var(--text); flex: 1; }
        .activity-time { font-size: 12px; color: var(--text-hint); }
        @media (max-width: 600px) {
          .metric-grid { grid-template-columns: 1fr 1fr; }
          .user-chip { display: none; }
        }
      `}</style>
    </div>
  );
}
