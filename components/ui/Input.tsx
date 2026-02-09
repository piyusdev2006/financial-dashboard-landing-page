import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
}

export function Input({ className = "", icon, ...props }: InputProps) {
  return (
    <div className="relative flex items-center w-full">
      {icon && (
        <div className="absolute left-3 text-muted z-10 pointer-events-none">
          {icon}
        </div>
      )}
      <input
        className={`flex h-10 w-full rounded-pill border-2 border-border-strong bg-surface px-4 py-2 text-sm text-primary placeholder:text-muted shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:border-accent disabled:cursor-not-allowed disabled:opacity-50 transition-all ${icon ? "pl-10" : ""} ${className}`}
        {...props}
      />
    </div>
  );
}
