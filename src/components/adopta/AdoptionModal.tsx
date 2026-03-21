"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { z } from "zod";
import { adoptionSchema } from "@/lib/validations";
import { Animal } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface AdoptionModalProps {
  animal: Animal | null;
  open: boolean;
  onClose: () => void;
}

type FormData = z.infer<typeof adoptionSchema>;

export function AdoptionModal({ animal, open, onClose }: AdoptionModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormData>({
    resolver: zodResolver(adoptionSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      message: "",
      animalId: animal?.id ?? 0,
    },
  });

  useEffect(() => {
    if (animal) {
      reset({ animalId: animal.id, fullName: "", email: "", phone: "", address: "", message: "" });
    }
  }, [animal, reset]);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  const onSubmit = async (values: FormData) => {
    const res = await fetch("/api/adoptions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (res.ok) {
      reset({ animalId: animal?.id ?? 0, fullName: "", email: "", phone: "", address: "", message: "" });
      setTimeout(onClose, 1000);
    }
  };

  return (
    <AnimatePresence>
      {open && animal ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[var(--charcoal)]/75 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-x-4 top-1/2 z-50 max-h-[90vh] -translate-y-1/2 overflow-y-auto rounded-3xl bg-[var(--paper)] shadow-[0_32px_80px_rgba(44,36,22,0.3)] md:left-1/2 md:w-full md:max-w-lg md:-translate-x-1/2"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="border-b border-[var(--sand-light)] bg-[var(--cream-dark)] p-6 pb-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[var(--charcoal)]">Solicitar adopción</h2>
                  <p className="mt-1 font-body text-sm text-[var(--charcoal-soft)]">
                    para <span className="font-extrabold text-[var(--terracotta)]">{animal.name}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl p-2 text-[var(--charcoal-soft)] transition-all duration-200 hover:bg-[var(--paper)] hover:text-[var(--terracotta)]"
                  aria-label="Cerrar modal"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <form className="space-y-4 p-6" onSubmit={handleSubmit(onSubmit)}>
              <input type="hidden" value={animal.id} {...register("animalId", { valueAsNumber: true })} />

              <Input label="Nombre completo" error={errors.fullName?.message} {...register("fullName")} />
              <Input label="Email" error={errors.email?.message} type="email" {...register("email")} />
              <Input label="Teléfono" error={errors.phone?.message} inputMode="numeric" {...register("phone")} />
              <Input label="Dirección" error={errors.address?.message} {...register("address")} />

              <div>
                <label className="mb-1.5 block font-body text-sm font-bold text-[var(--charcoal-soft)]">Mensaje opcional</label>
                <textarea
                  rows={4}
                  className={`w-full rounded-xl border bg-[var(--cream)] px-4 py-3 font-body text-sm text-[var(--charcoal)] placeholder:text-[var(--sand)] transition-all duration-200 focus:border-[var(--terracotta)] focus:bg-[var(--paper)] focus:outline-none focus:ring-2 focus:ring-[var(--terracotta)]/20 ${
                    errors.message ? "border-[var(--error)] ring-2 ring-[var(--error)]/20" : "border-[var(--sand)]"
                  }`}
                  {...register("message")}
                />
                {errors.message ? <p className="mt-1 font-body text-xs text-[var(--error)]">{errors.message.message}</p> : null}
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
                <Button variant="ghost" onClick={onClose}>
                  Cancelar
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Enviando..." : "Enviar solicitud"}
                </Button>
              </div>

              {isSubmitSuccessful ? (
                <p className="rounded-2xl bg-[color:rgba(74,140,92,0.14)] px-4 py-3 font-body text-sm font-bold text-[var(--success)]">
                  Solicitud enviada correctamente.
                </p>
              ) : null}
            </form>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
