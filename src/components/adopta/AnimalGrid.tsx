"use client";

import { motion } from "framer-motion";
import { Animal } from "@/types";
import { AnimalCard } from "@/components/adopta/AnimalCard";

interface AnimalGridProps {
  animals: Animal[];
  isLoading: boolean;
  onSelect: (animal: Animal) => void;
}

export function AnimalGrid({ animals, isLoading, onSelect }: AnimalGridProps) {
  if (isLoading) {
    return <p className="px-6 py-12 text-center font-body text-sm text-[var(--charcoal-soft)]">Cargando animales...</p>;
  }

  if (!animals.length) {
    return (
      <div className="rounded-[2rem] border border-[var(--sand-light)] bg-[var(--paper)] px-6 py-12 text-center shadow-[0_16px_40px_rgba(44,36,22,0.06)]">
        <p className="font-display text-3xl font-bold text-[var(--charcoal)]">No encontramos coincidencias</p>
        <p className="mt-3 font-body text-sm text-[var(--charcoal-soft)]">Prueba con otros filtros para descubrir más animales disponibles.</p>
      </div>
    );
  }

  return (
    <div className="animals-grid">
      {animals.map((animal, index) => (
        <motion.div
          key={animal.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
        >
          <AnimalCard animal={animal} onAdopt={() => onSelect(animal)} />
        </motion.div>
      ))}
    </div>
  );
}
