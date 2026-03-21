"use client";

import useSWR from "swr";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const duration = 2500;
    const stepTime = 30;
    const increment = Math.max(1, Math.ceil(value / (duration / stepTime)));

    const id = window.setInterval(() => {
      start += increment;
      if (start >= value) {
        start = value;
        window.clearInterval(id);
      }
      setCount(start);
    }, stepTime);

    return () => window.clearInterval(id);
  }, [inView, value]);

  return <span ref={ref}>{count}</span>;
}

export function StatsSection() {
  const { data, error, isLoading } = useSWR("/api/stats", fetcher);

  if (error) return null;
  if (isLoading || !data) {
    return <div className="px-6 py-16 text-center font-body text-sm text-[var(--charcoal-soft)]">Cargando estadísticas...</div>;
  }

  const stats = [
    { label: "Animales rescatados", value: data.animalsRescued ?? 0 },
    { label: "Adopciones felices", value: data.animalsAdopted ?? 0 },
    { label: "Donantes activos", value: data.activeDonors ?? 0 },
    { label: "Años acompañando", value: data.yearsActive ?? 0 },
  ];

  return (
    <section className="relative overflow-hidden bg-[var(--charcoal)] py-20">
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[radial-gradient(var(--cream)_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="container relative z-10 px-6">
        <div className="mb-12 text-center">
          <p className="font-body text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--sand)]">Impacto medible</p>
          <h2 className="mt-4 font-display text-4xl font-black text-[var(--cream)] md:text-5xl">Un refugio sostenido por actos reales</h2>
        </div>

        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="mb-2 font-display text-[clamp(3.5rem,6vw,5.5rem)] font-black italic leading-none text-[var(--terracotta-light)]">
                <Counter value={stat.value} />
              </div>
              <div className="font-body text-sm font-bold uppercase tracking-wide text-[var(--sand)]">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
