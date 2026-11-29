import React from "react";
import { cn } from "../../lib/utils";

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const variants = {
    primary: "bg-brand-950 text-white hover:bg-brand-900 shadow-sm",
    secondary:
      "bg-white text-brand-950 border border-slate-200 hover:border-brand-700 hover:bg-brand-50",
    ghost:
      "bg-transparent text-slate-600 hover:bg-slate-100 hover:text-brand-950",
    sand: "bg-sand text-brand-950 hover:brightness-95",
  };
  const sizes = {
    sm: "px-3 py-2 text-xs",
    md: "px-5 py-3 text-sm",
    lg: "px-6 py-4 text-lg",
  };
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
