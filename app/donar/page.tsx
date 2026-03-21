"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DonationForm } from "@/components/donar/DonationForm";
import { ImpactSection } from "@/components/donar/ImpactSection";

export default function DonarPage() {
  return (
    <main className="min-h-screen bg-[var(--cream)]">
      <Navbar />

      <section className="relative overflow-hidden bg-[var(--cream-dark)] py-12">
        <div className="container px-6">
          <div className="max-w-3xl">
            <p className="font-body text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brown-light)]">Cuidado sostenido</p>
            <h1 className="mt-3 font-display text-[clamp(3rem,7vw,5.5rem)] font-black leading-[0.95] text-[var(--charcoal)]">
              Donar también es <span className="italic text-[var(--terracotta)]">adoptar futuro</span>.
            </h1>
            <p className="mt-4 font-body text-base leading-relaxed text-[var(--charcoal-soft)]">
              Tu contribución ayuda a alimentar, atender y acompañar a los animales rescatados mientras llega su hogar definitivo.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:items-start">
            <DonationForm />
            <ImpactSection />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
