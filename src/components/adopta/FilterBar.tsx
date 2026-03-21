"use client";

interface FilterBarProps {
  species: string;
  gender: string;
  onSpeciesChange: (value: string) => void;
  onGenderChange: (value: string) => void;
}

const selectClassName =
  "w-full rounded-xl border border-[var(--sand)] bg-[var(--cream)] px-4 py-3 font-body text-sm text-[var(--charcoal)] transition-all duration-200 focus:border-[var(--terracotta)] focus:bg-[var(--paper)] focus:outline-none focus:ring-2 focus:ring-[var(--terracotta)]/20";

export function FilterBar({ species, gender, onSpeciesChange, onGenderChange }: FilterBarProps) {
  return (
    <div className="grid gap-4 rounded-[2rem] border border-[var(--sand-light)] bg-[var(--paper)] p-5 shadow-[0_16px_40px_rgba(44,36,22,0.05)] md:grid-cols-2">
      <div>
        <label className="mb-1.5 block font-body text-sm font-bold text-[var(--charcoal-soft)]">Especie</label>
        <select value={species} onChange={(e) => onSpeciesChange(e.target.value)} className={selectClassName}>
          <option value="">Todos</option>
          <option value="dog">Perros</option>
          <option value="cat">Gatos</option>
          <option value="other">Otros</option>
        </select>
      </div>

      <div>
        <label className="mb-1.5 block font-body text-sm font-bold text-[var(--charcoal-soft)]">Género</label>
        <select value={gender} onChange={(e) => onGenderChange(e.target.value)} className={selectClassName}>
          <option value="">Todos</option>
          <option value="male">Macho</option>
          <option value="female">Hembra</option>
        </select>
      </div>
    </div>
  );
}
