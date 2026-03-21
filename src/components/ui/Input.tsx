import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ className = "", label, error, disabled, id, ...props }: InputProps) {
  const inputId = id ?? props.name;

  return (
    <div>
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-1.5 block font-body text-sm font-bold text-[var(--charcoal-soft)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        disabled={disabled}
        className={`w-full rounded-xl border bg-[var(--cream)] px-4 py-3 font-body text-sm text-[var(--charcoal)] placeholder:text-[var(--sand)] transition-all duration-200 focus:border-[var(--terracotta)] focus:bg-[var(--paper)] focus:outline-none focus:ring-2 focus:ring-[var(--terracotta)]/20 ${
          error
            ? "border-[var(--error)] ring-2 ring-[var(--error)]/20"
            : "border-[var(--sand)]"
        } ${disabled ? "cursor-not-allowed bg-[var(--cream-dark)] text-[var(--brown-light)]" : ""} ${className}`}
        {...props}
      />
      {error ? <p className="mt-1 font-body text-xs text-[var(--error)]">{error}</p> : null}
    </div>
  );
}
