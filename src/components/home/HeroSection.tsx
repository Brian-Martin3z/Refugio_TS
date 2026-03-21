"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="hero-bg relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute -right-32 -top-32 h-[600px] w-[600px] rounded-full bg-[var(--sage)]/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full bg-[var(--terracotta)]/8 blur-3xl" />

      <div className="container relative z-10 grid items-center gap-12 px-6 py-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--sage-light)] bg-[color:rgba(154,184,159,0.3)] px-4 py-2 font-body text-sm font-extrabold text-[var(--sage-dark)]"
          >
            <span>🐾</span> Refugio de animales · Toluca, México
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-6 max-w-4xl font-display text-[clamp(3rem,8vw,7rem)] font-black leading-[0.95] tracking-tight text-[var(--charcoal)]"
          >
            Cada pata
            <br />
            <span className="text-[var(--terracotta)] italic">merece</span>
            <br />
            un hogar.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mb-10 max-w-lg font-body text-lg leading-relaxed text-[var(--charcoal-soft)]"
          >
            Miles de animales esperan una segunda oportunidad. Tu decisión de hoy cambia una vida para siempre.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/adopta"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--terracotta)] px-7 py-3.5 font-body text-[15px] font-extrabold text-white shadow-[0_4px_16px_rgba(196,98,45,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--terracotta-dark)] hover:shadow-[0_6px_24px_rgba(196,98,45,0.45)]"
            >
              Adoptar ahora
            </Link>
            <Link
              href="/donar"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-[var(--sage)] bg-transparent px-7 py-3.5 font-body text-[15px] font-extrabold text-[var(--sage-dark)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--sage)] hover:text-white"
            >
              Hacer una donación
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[460px]"
        >
          <div className="absolute -left-4 top-12 h-40 w-40 rounded-full border border-[var(--sand-light)] bg-[var(--paper)]/30 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-[var(--sand-light)] bg-[var(--paper)] p-4 shadow-[0_24px_80px_rgba(44,36,22,0.12)]">
            <div className="aspect-[4/5] rounded-[1.5rem] bg-[url('https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center" />
            <div className="absolute bottom-8 left-8 max-w-[220px] rounded-[1.5rem] border border-[var(--sand-light)] bg-[var(--paper)]/88 p-4 backdrop-blur-sm">
              <p className="font-body text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--brown-light)]">
                Encuentro real
              </p>
              <p className="mt-2 font-display text-2xl font-black italic text-[var(--charcoal)]">Una historia empieza al mirarse.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
