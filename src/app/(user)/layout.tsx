// app/(user)/layout.tsx
import { RoleGuard } from "@/components/auth/RoleGuard";
import Sidebar from "@/components/layout/Sidebar";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleGuard allowedRoles={["buyer", "seller", "admin", "superadmin"]}>
      <div className="app-shell">
        <Sidebar />
        <main className="app-main">{children}</main>
      </div>
      <style>{`
        .app-shell {
          display: flex;
          min-height: 100dvh;
          background: var(--bg-subtle);
        }
        .app-main {
          flex: 1;
          min-width: 0;
          overflow-y: auto;
          padding: 2rem 2.5rem;
        }
        @media (max-width: 768px) {
          .app-main {
            padding: 1.25rem 1rem;
          }
        }
      `}</style>
    </RoleGuard>
  );
}
