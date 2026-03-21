"use client";

import { useMemo, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FilterBar } from "@/components/adopta/FilterBar";
import { AnimalGrid } from "@/components/adopta/AnimalGrid";
import { AdoptionModal } from "@/components/adopta/AdoptionModal";
import { useAnimals } from "@/hooks/useAnimals";
import { Animal } from "@/types";

export default function AdoptaPage() {
  const [species, setSpecies] = useState("");
  const [gender, setGender] = useState("");
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [openModal, setOpenModal] = useState(false);

  const { animals, isLoading } = useAnimals({ species, gender, status: "available" });
  const filteredAnimals = useMemo(() => animals, [animals]);

  return (
    <main className="min-h-screen bg-[var(--cream)]">
      <Navbar />

      <section className="hero-bg relative overflow-hidden pb-16 pt-10">
        <div className="container relative z-10 space-y-8 px-6">
          <div className="max-w-3xl">
            <p className="font-body text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brown-light)]">Adopción consciente</p>
            <h1 className="mt-3 font-display text-[clamp(3rem,7vw,5.5rem)] font-black leading-[0.95] text-[var(--charcoal)]">
              Encuentra a tu próximo <span className="italic text-[var(--terracotta)]">compañero</span>.
            </h1>
            <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-[var(--charcoal-soft)]">
              Filtra por especie o género, conoce sus historias y envía tu solicitud cuando sientas esa conexión.
            </p>
          </div>

          <FilterBar species={species} gender={gender} onSpeciesChange={setSpecies} onGenderChange={setGender} />
          <AnimalGrid
            animals={filteredAnimals}
            isLoading={isLoading}
            onSelect={(animal: Animal) => {
              setSelectedAnimal(animal);
              setOpenModal(true);
            }}
          />
        </div>
      </section>

      <AdoptionModal animal={selectedAnimal} open={openModal} onClose={() => setOpenModal(false)} />
      <Footer />
    </main>
  );
}
