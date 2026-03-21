"use client";

import { Input } from "@/components/ui/Input";

interface AmountSelectorProps {
  amount: number;
  onChange: (amount: number) => void;
}

const options = [50, 100, 200, 500];

export function AmountSelector({ amount, onChange }: AmountSelectorProps) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`rounded-2xl border-2 px-6 py-4 font-display text-lg font-bold transition-all duration-200 ${
              amount === opt
                ? "scale-105 border-[var(--terracotta)] bg-[var(--terracotta)] text-white shadow-[0_4px_16px_rgba(196,98,45,0.35)]"
                : "border-[var(--sand)] bg-[var(--paper)] text-[var(--charcoal)] hover:border-[var(--terracotta)] hover:text-[var(--terracotta)]"
            }`}
          >
            ${opt}
          </button>
        ))}
      </div>

      <Input
        type="number"
        min={10}
        placeholder="Otro monto"
        value={amount >= 10 && !options.includes(amount) ? amount : ""}
        onChange={(event) => onChange(Number(event.target.value) || 0)}
      />
    </div>
  );
}
