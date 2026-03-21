import React from "react";
import { Animal } from "@/types";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "species" | "status";
  status?: Animal["status"];
  className?: string;
}

export function Badge({ children, variant = "species", status = "available", className = "" }: BadgeProps) {
  const base =
    "inline-flex items-center rounded-full border px-3 py-1 font-body text-[11px] font-extrabold uppercase tracking-[0.16em]";

  const statusColors: Record<Animal["status"], string> = {
    available:
      "badge-available border-[var(--sage-light)] bg-[color:rgba(154,184,159,0.3)] text-[var(--sage-dark)]",
    adopted: "border-[var(--sand-light)] bg-[var(--sand-light)] text-[var(--brown)]",
    reserved: "border-[var(--terracotta-light)] bg-[color:rgba(232,132,90,0.18)] text-[var(--terracotta-dark)]",
  };

  const colors =
    variant === "species"
      ? "border-[var(--sand-light)] bg-[var(--paper)]/90 text-[var(--charcoal-soft)]"
      : statusColors[status];

  return <span className={`${base} ${colors} ${className}`}>{children}</span>;
}
