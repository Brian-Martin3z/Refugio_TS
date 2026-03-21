import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-2xl font-body text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--terracotta)]/20 disabled:cursor-not-allowed disabled:opacity-60";

  const sizes = {
    md: "px-6 py-3 font-extrabold",
    lg: "px-7 py-3.5 text-[15px] font-extrabold",
  };

  const styles = {
    primary:
      "bg-[var(--terracotta)] text-white shadow-[0_4px_16px_rgba(196,98,45,0.35)] hover:-translate-y-0.5 hover:bg-[var(--terracotta-dark)] hover:shadow-[0_6px_24px_rgba(196,98,45,0.45)] active:translate-y-0 active:shadow-sm",
    secondary:
      "border-2 border-[var(--sage)] bg-transparent text-[var(--sage-dark)] hover:-translate-y-0.5 hover:bg-[var(--sage)] hover:text-white",
    ghost:
      "rounded-xl px-4 py-2 font-bold text-[var(--charcoal-soft)] hover:bg-[var(--cream-dark)]",
  };

  return <button type={type} className={`${base} ${sizes[size]} ${styles[variant]} ${className}`} {...props} />;
}
