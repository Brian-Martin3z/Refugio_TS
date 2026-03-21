export function ImpactSection() {
  const items = [
    { title: "$50", subtitle: "1 semana de alimento para un cachorro" },
    { title: "$200", subtitle: "Vacuna completa" },
    { title: "$500", subtitle: "Esterilización y recuperación" },
  ];

  return (
    <section className="mt-10 px-0 py-0">
      <div className="mb-6">
        <p className="font-body text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brown-light)]">Transparencia</p>
        <h2 className="mt-3 font-display text-4xl font-black text-[var(--charcoal)]">¿En qué se usa tu donación?</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {items.map((item, index) => (
          <article
            key={item.title}
            className={`rounded-[2rem] border p-6 shadow-[0_16px_40px_rgba(44,36,22,0.06)] ${
              index === 1
                ? "border-[var(--terracotta-light)] bg-[color:rgba(232,132,90,0.12)]"
                : "border-[var(--sand-light)] bg-[var(--paper)]"
            }`}
          >
            <h3 className="font-display text-3xl font-black italic text-[var(--terracotta)]">{item.title}</h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-[var(--charcoal-soft)]">{item.subtitle}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
