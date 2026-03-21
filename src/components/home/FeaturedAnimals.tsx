"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useAnimals } from "@/hooks/useAnimals";
import { AnimalCard } from "@/components/adopta/AnimalCard";

export function FeaturedAnimals() {
  const router = useRouter();
  const { animals, isLoading } = useAnimals({ status: "available", limit: 3 });

  if (isLoading) {
    return <p className="px-6 py-12 text-center font-body text-sm text-[var(--charcoal-soft)]">Cargando animales...</p>;
  }

  return (
    <section className="bg-[var(--cream)] py-20">
      <div className="container px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-body text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brown-light)]">
              Ventanas vivientes
            </p>
            <h2 className="mt-3 font-display text-4xl font-black text-[var(--charcoal)] md:text-5xl">
              Conoce a quienes esperan tu amor
            </h2>
          </div>

          <Link
            href="/adopta"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-[var(--sage)] bg-transparent px-6 py-3 font-body text-sm font-extrabold text-[var(--sage-dark)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--sage)] hover:text-white"
          >
            Ver todos
          </Link>
        </div>

        <div className="animals-grid">
          {animals.map((animal, index) => (
            <motion.div
              key={animal.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <AnimalCard animal={animal} onAdopt={() => router.push("/adopta")} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
