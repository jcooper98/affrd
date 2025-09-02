"use client";

import React from "react";

export function Card({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="card p-6">
      <h1 className="text-[28px] font-semibold">{title}</h1>
      {subtitle && (
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>{subtitle}</p>
      )}
      <div className="mt-6 grid gap-4">{children}</div>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="grid gap-3">{children}</div>
    </section>
  );
}

export function Input({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="grid gap-1">
      <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{label}</span>
      <input {...props} className="input-dark h-11 px-3" />
    </label>
  );
}

export function Select({ label, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return (
    <label className="grid gap-1">
      <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{label}</span>
      <select {...props} className="input-dark h-11 px-3">{children}</select>
    </label>
  );
}

export function Checkbox({ label, checked, onChange, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Create a synthetic change event
    const syntheticEvent = {
      currentTarget: { checked: !checked },
      target: { checked: !checked }
    } as React.ChangeEvent<HTMLInputElement>;
    
    if (onChange) {
      onChange(syntheticEvent);
    }
  };

  return (
    <div className="flex items-center gap-3 text-sm cursor-pointer hover:opacity-80 transition-opacity" onClick={handleClick}>
      <div className="relative">
        <input 
          type="checkbox" 
          className="sr-only"
          checked={checked || false}
          onChange={() => {}} // Controlled component
          {...props} 
        />
        <div 
          className="w-5 h-5 rounded border-2 cursor-pointer flex items-center justify-center transition-all duration-200"
          style={{
            backgroundColor: checked ? "var(--accent)" : "var(--bg-elevated)",
            borderColor: checked ? "var(--accent)" : "var(--border)",
          }}
        >
          {checked && (
            <svg 
              className="w-3 h-3 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={3} 
                d="M5 13l4 4L19 7" 
              />
            </svg>
          )}
        </div>
      </div>
      <span className="select-none">{label}</span>
    </div>
  );
}

export function Currency({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <Input label={label} inputMode="decimal" type="number" step="0.01" {...props} />;
}
