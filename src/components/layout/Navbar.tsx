"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 900px)");
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [isOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const navItems = [
    { href: "/", label: "Inicio" },
    { href: "/adopta", label: "Adopta" },
    { href: "/donar", label: "Donar" },
  ];

  return (
    <header
      data-scrolled={scrolled}
      className="sticky top-0 z-50 border-b border-transparent transition-all duration-300 data-[scrolled=true]:border-[var(--sand-light)] data-[scrolled=true]:bg-[var(--paper)]/90 data-[scrolled=true]:shadow-[0_2px_20px_rgba(44,36,22,0.08)] data-[scrolled=true]:backdrop-blur-md"
    >
      <div className="container flex w-full items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--sand-light)] bg-[var(--paper)] text-lg shadow-[0_10px_30px_rgba(124,74,45,0.08)]">
            🐾
          </span>
          <span className="font-display text-xl font-black tracking-tight text-[var(--charcoal)]">
            Huellitas <span className="text-[var(--terracotta)] italic">Felices</span>
          </span>
        </Link>

        {!isMobile ? (
          <nav className="flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative font-body text-sm font-extrabold text-[var(--charcoal-soft)] transition-colors duration-200 after:absolute after:bottom-[-6px] after:left-0 after:h-[2px] after:w-0 after:bg-[var(--terracotta)] after:transition-all after:duration-300 hover:text-[var(--charcoal)] hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/adopta"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--terracotta)] px-5 py-2.5 font-body text-sm font-extrabold text-white shadow-[0_4px_16px_rgba(196,98,45,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--terracotta-dark)] hover:shadow-[0_6px_24px_rgba(196,98,45,0.45)]"
            >
              Adoptar hoy
            </Link>
          </nav>
        ) : (
          <div ref={menuRef} className="relative">
            <button
              aria-label="Menú"
              onClick={() => setIsOpen((value) => !value)}
              className="rounded-xl p-2 text-[var(--charcoal-soft)] transition-all duration-200 hover:bg-[var(--cream-dark)] hover:text-[var(--terracotta)]"
            >
              {isOpen ? <X /> : <Menu />}
            </button>

            <AnimatePresence>
              {isOpen ? (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute right-0 top-full mt-3 flex w-56 flex-col gap-1 rounded-[28px] border border-[var(--sand-light)] bg-[var(--paper)]/95 p-4 shadow-[0_8px_32px_rgba(44,36,22,0.12)] backdrop-blur-md"
                >
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-2xl px-4 py-3 font-body text-sm font-bold text-[var(--charcoal-soft)] transition-all duration-200 hover:bg-[var(--cream-dark)] hover:text-[var(--terracotta)]"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/adopta"
                    onClick={() => setIsOpen(false)}
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--terracotta)] px-6 py-3 font-body text-sm font-extrabold text-white shadow-[0_4px_16px_rgba(196,98,45,0.35)] transition-all duration-200 hover:bg-[var(--terracotta-dark)]"
                  >
                    Adoptar hoy
                  </Link>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        )}
      </div>
    </header>
  );
}
