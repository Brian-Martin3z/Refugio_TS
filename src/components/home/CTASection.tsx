import Link from "next/link";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[var(--cream-dark)] py-20">
      <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_center,rgba(196,98,45,0.14),transparent_55%)] lg:block" />

      <div className="container relative flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-[var(--sand-light)] bg-[var(--paper)] px-8 py-10 shadow-[0_24px_80px_rgba(44,36,22,0.08)] sm:px-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="font-body text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brown-light)]">Sumarte también cambia vidas</p>
          <h3 className="mt-3 font-display text-4xl font-black text-[var(--charcoal)]">
            Tu donación alimenta, cura y devuelve esperanza.
          </h3>
          <p className="mt-3 max-w-xl font-body text-base leading-relaxed text-[var(--charcoal-soft)]">
            Con cada aporte estamos más cerca de un nuevo hogar, una recuperación completa y una historia feliz.
          </p>
        </div>

        <Link
          href="/donar"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--terracotta)] px-7 py-3.5 font-body text-[15px] font-extrabold text-white shadow-[0_4px_16px_rgba(196,98,45,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--terracotta-dark)] hover:shadow-[0_6px_24px_rgba(196,98,45,0.45)]"
        >
          Donar ahora
        </Link>
      </div>
    </section>
  );
}
