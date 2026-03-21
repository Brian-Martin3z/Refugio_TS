"use client";

import Image from "next/image";
import { Animal } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const blurDataURL = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMzYwJyBoZWlnaHQ9JzI0MCcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48cmVjdCB3aWR0aD0nMzYwJyBoZWlnaHQ9JzI0MCcgZmlsbD0nI2U4ZDRiYScvPjwvc3ZnPg==";

interface AnimalCardProps {
  animal: Animal;
  onAdopt: () => void;
}

function formatAge(months: number) {
  if (months >= 12) {
    const years = Math.floor(months / 12);
    return `${years} ${years > 1 ? "años" : "año"}`;
  }

  return `${months} meses`;
}

export function AnimalCard({ animal, onAdopt }: AnimalCardProps) {
  const speciesLabel = animal.species === "dog" ? "Perro" : animal.species === "cat" ? "Gato" : "Otro";
  const statusLabel =
    animal.status === "available" ? "Disponible" : animal.status === "adopted" ? "Adoptado" : "Reservado";

  return (
    <article className="group relative cursor-pointer overflow-hidden rounded-3xl border border-[var(--sand-light)] bg-[var(--paper)] shadow-[0_2px_16px_rgba(44,36,22,0.06)] transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_12px_48px_rgba(44,36,22,0.15)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={animal.imageUrl}
          alt={animal.name}
          fill
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          placeholder="blur"
          blurDataURL={blurDataURL}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[color:rgba(44,36,22,0.4)] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute left-3 top-3">
          <Badge variant="species">🐾 {speciesLabel}</Badge>
        </div>
        <div className="absolute right-3 top-3">
          <Badge variant="status" status={animal.status}>
            {statusLabel}
          </Badge>
        </div>
      </div>

      <div className="p-5">
        <h3 className="mb-1 font-display text-xl font-bold text-[var(--charcoal)]">{animal.name}</h3>
        <p className="mb-1 font-body text-sm text-[var(--charcoal-soft)]">
          {animal.breed || "Sin raza definida"} · {formatAge(animal.age)}
        </p>
        <p className="mb-4 line-clamp-2 font-body text-sm text-[var(--brown-light)]">{animal.description}</p>
        <Button onClick={onAdopt} className="w-full">
          Quiero adoptarlo
        </Button>
      </div>
    </article>
  );
}
