export function Footer() {
  return (
    <footer className="bg-[var(--charcoal)] px-6 pb-8 pt-16 text-[var(--sand-light)]">
      <div className="container flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="font-display text-4xl font-black italic text-[var(--cream)]">Huellitas Felices</div>
          <p className="mt-2 max-w-xs font-body text-sm leading-relaxed text-[var(--sand)]">
            Cada animal merece amor, cuidado y un hogar para siempre.
          </p>
        </div>

        <div className="space-y-2 font-body text-sm text-[var(--sand)] md:text-right">
          <p>Refugio independiente · Toluca, México</p>
          <p>© {new Date().getFullYear()} Huellitas Felices. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
