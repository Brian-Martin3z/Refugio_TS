"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { donationSchema } from "@/lib/validations";
import { AmountSelector } from "@/components/donar/AmountSelector";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type DonationData = z.infer<typeof donationSchema>;

const confettiColors = ["var(--terracotta)", "var(--terracotta-light)", "var(--sage)", "var(--sand)", "var(--cream-dark)"];

export function DonationForm() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<DonationData>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      amount: 0,
      message: "",
      anonymous: false,
    },
  });

  const [success, setSuccess] = useState(false);

  const onSubmit = async (data: DonationData) => {
    const res = await fetch("/api/donations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setSuccess(true);
      reset();
      window.setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-[var(--sand-light)] bg-[var(--paper)] p-6 shadow-[0_24px_80px_rgba(44,36,22,0.08)] md:p-8">
      <div className="mb-6 max-w-2xl">
        <p className="font-body text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brown-light)]">Apoyo directo</p>
        <h2 className="mt-3 font-display text-4xl font-black text-[var(--charcoal)]">Haz tu donación</h2>
        <p className="mt-3 font-body text-sm leading-relaxed text-[var(--charcoal-soft)]">
          Cada peso ayuda con alimento, atención médica y rehabilitación para animales rescatados.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input label="Nombre completo" error={errors.fullName?.message} {...register("fullName")} />
        <Input label="Email" error={errors.email?.message} type="email" {...register("email")} />

        <div>
          <label className="mb-1.5 block font-body text-sm font-bold text-[var(--charcoal-soft)]">Monto</label>
          <Controller control={control} name="amount" render={({ field: { value, onChange } }) => <AmountSelector amount={value} onChange={onChange} />} />
          {errors.amount ? <span className="mt-1 block font-body text-xs text-[var(--error)]">{errors.amount.message}</span> : null}
        </div>

        <div>
          <label className="mb-1.5 block font-body text-sm font-bold text-[var(--charcoal-soft)]">Mensaje opcional</label>
          <textarea
            className={`w-full rounded-xl border bg-[var(--cream)] px-4 py-3 font-body text-sm text-[var(--charcoal)] placeholder:text-[var(--sand)] transition-all duration-200 focus:border-[var(--terracotta)] focus:bg-[var(--paper)] focus:outline-none focus:ring-2 focus:ring-[var(--terracotta)]/20 ${
              errors.message ? "border-[var(--error)] ring-2 ring-[var(--error)]/20" : "border-[var(--sand)]"
            }`}
            rows={4}
            {...register("message")}
          />
          {errors.message ? <span className="mt-1 block font-body text-xs text-[var(--error)]">{errors.message.message}</span> : null}
        </div>

        <label className="flex items-center gap-3 rounded-2xl bg-[var(--cream)] px-4 py-3">
          <input type="checkbox" {...register("anonymous")} className="h-4 w-4 rounded border-[var(--sand)] accent-[var(--terracotta)]" />
          <span className="font-body text-sm text-[var(--charcoal-soft)]">Donación anónima</span>
        </label>

        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Procesando..." : "Enviar donación"}
        </Button>

        {success ? (
          <div className="relative overflow-hidden rounded-[1.5rem] border border-[color:rgba(74,140,92,0.24)] bg-[color:rgba(74,140,92,0.12)] px-4 py-6">
            <p className="relative z-10 font-body text-sm font-bold text-[var(--success)]">¡Gracias por tu apoyo! Tu donación ya está registrada.</p>
            {Array.from({ length: 16 }).map((_, index) => (
              <span
                key={index}
                className="confetti-piece"
                style={{
                  left: `${6 + index * 6}%`,
                  top: "-10px",
                  backgroundColor: confettiColors[index % confettiColors.length],
                  animationDuration: `${2.4 + (index % 5) * 0.35}s`,
                  animationDelay: `${(index % 4) * 0.06}s`,
                }}
              />
            ))}
          </div>
        ) : null}
      </form>
    </section>
  );
}
