// components/layout/Sidebar.tsx
"use client";

import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const userNavItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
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
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    label: "Settings",
    href: "/settings",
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
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    ),
  },
];

const adminNavItems: NavItem[] = [
  {
    label: "Admin panel",
    href: "/admin",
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
];

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function getRoleBadgeStyle(role: string) {
  const map: Record<string, string> = {
    admin: "var(--info-bg)",
    superadmin: "#fdf2ff",
    buyer: "var(--bg-muted)",
    seller: "var(--success-bg)",
  };
  return map[role] ?? "var(--bg-muted)";
}

function getRoleTextColor(role: string) {
  const map: Record<string, string> = {
    admin: "var(--info)",
    superadmin: "#7c3aed",
    buyer: "var(--text-muted)",
    seller: "var(--success)",
  };
  return map[role] ?? "var(--text-muted)";
}

export default function Sidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const isAdmin = user?.role === "admin" || user?.role === "superadmin";

  const navItems = [...userNavItems, ...(isAdmin ? adminNavItems : [])];

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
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

      {/* Nav */}
      <nav className="sidebar-nav">
        <span className="nav-section-label">Main</span>
        {navItems.map((item) => {
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-item ${isActive ? "active" : ""}`}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* User + Logout */}
      {user && (
        <div className="sidebar-user">
          <div className="user-row">
            <div className="user-avatar">{getInitials(user.name)}</div>
            <div className="user-meta">
              <span className="user-name">{user.name}</span>
              <span
                className="user-role"
                style={{
                  background: getRoleBadgeStyle(user.role),
                  color: getRoleTextColor(user.role),
                }}
              >
                {user.role}
              </span>
            </div>
          </div>
          <button className="logout-btn" onClick={logout} title="Sign out">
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
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>
      )}

      <style>{`
        .sidebar {
          width: 220px;
          flex-shrink: 0;
          height: 100dvh;
          position: sticky;
          top: 0;
          display: flex;
          flex-direction: column;
          background: var(--bg);
          border-right: 0.5px solid var(--border);
          padding: 0;
          overflow-y: auto;
        }
        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 18px 16px 16px;
          font-size: 14px;
          font-weight: 500;
          color: var(--text);
          border-bottom: 0.5px solid var(--border);
          margin-bottom: 8px;
        }
        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 1px;
          padding: 4px 8px;
        }
        .nav-section-label {
          font-size: 11px;
          font-weight: 500;
          color: var(--text-hint);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          padding: 8px 8px 4px;
          display: block;
        }
        .nav-item {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 8px 10px;
          border-radius: var(--radius-sm);
          font-size: 14px;
          color: var(--text-muted);
          text-decoration: none;
          transition: background 0.12s, color 0.12s;
        }
        .nav-item:hover {
          background: var(--bg-muted);
          color: var(--text);
        }
        .nav-item.active {
          background: var(--bg-muted);
          color: var(--text);
          font-weight: 500;
        }
        .nav-icon {
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }
        .sidebar-user {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 14px;
          border-top: 0.5px solid var(--border);
          margin-top: 8px;
        }
        .user-row {
          display: flex;
          align-items: center;
          gap: 9px;
          flex: 1;
          min-width: 0;
        }
        .user-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--bg-muted);
          border: 0.5px solid var(--border-strong);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 500;
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .user-meta {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }
        .user-name {
          font-size: 13px;
          font-weight: 500;
          color: var(--text);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .user-role {
          font-size: 11px;
          font-weight: 500;
          padding: 1px 6px;
          border-radius: 99px;
          align-self: flex-start;
          text-transform: capitalize;
        }
        .logout-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
          border-radius: var(--radius-sm);
          border: 0.5px solid transparent;
          background: transparent;
          color: var(--text-hint);
          cursor: pointer;
          transition: background 0.12s, color 0.12s;
          flex-shrink: 0;
        }
        .logout-btn:hover {
          background: var(--bg-muted);
          color: var(--danger);
        }
      `}</style>
    </aside>
  );
}
