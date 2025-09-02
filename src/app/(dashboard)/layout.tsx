"use client";

import Link from "next/link";
import { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-[280px_1fr]" style={{ backgroundColor: "var(--bg)" }}>
      <aside className="p-6 flex flex-col gap-6" style={{ backgroundColor: "var(--panel)", borderRight: "1px solid var(--border)" }}>
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div 
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <span className="text-white font-bold text-lg">A</span>
          </div>
          <span className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
            Afford
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-1">
          <NavLink href="/dashboard/analysis" icon="📊">
            Analysis
          </NavLink>
          <NavLink href="/dashboard/profile" icon="👤">
            My Profile
          </NavLink>
          <NavLink href="/dashboard/what-if" icon="🤔">
            What If?
          </NavLink>
          <NavLink href="/dashboard/dream-home" icon="🏡">
            Dream Home
          </NavLink>
          <NavLink href="/dashboard/settings" icon="⚙️">
            Settings
          </NavLink>
        </nav>

        {/* Footer */}
        <div className="text-xs" style={{ color: "var(--text-muted)" }}>
          © {new Date().getFullYear()} Afford
        </div>
      </aside>
      <main className="overflow-auto">{children}</main>
    </div>
  );
}

function NavLink({ href, icon, children }: { href: string; icon: string; children: string }) {
  return (
    <Link 
      href={href}
      className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors"
      style={{ 
        color: "var(--text-secondary)",
        '--hover-bg': 'var(--surface-muted)'
      } as any}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--surface-muted)';
        e.currentTarget.style.color = 'var(--text-primary)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent';
        e.currentTarget.style.color = 'var(--text-secondary)';
      }}
    >
      <span className="text-lg">{icon}</span>
      <span className="font-medium">{children}</span>
    </Link>
  );
}


