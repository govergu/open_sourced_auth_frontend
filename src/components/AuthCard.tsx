// components/auth/AuthCard.tsx

interface AuthCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function AuthCard({ title, description, children }: AuthCardProps) {
  return (
    <div className="auth-card">
      <div className="auth-card-header">
        <h1 className="auth-card-title">{title}</h1>
        {description && <p className="auth-card-desc">{description}</p>}
      </div>
      {children}
      <style>{`
        .auth-card {
          background: var(--bg);
          border: 0.5px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 2rem;
          width: 100%;
          max-width: 400px;
          box-shadow: var(--shadow);
        }
        .auth-card-header {
          margin-bottom: 1.75rem;
        }
        .auth-card-title {
          font-size: 20px;
          font-weight: 500;
          color: var(--text);
          letter-spacing: -0.01em;
          margin-bottom: 4px;
        }
        .auth-card-desc {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.55;
        }
      `}</style>
    </div>
  );
}
