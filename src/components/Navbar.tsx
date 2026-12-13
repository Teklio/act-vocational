"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaBars, FaMapMarkerAlt, FaPhoneAlt, FaTimes } from "react-icons/fa";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";
  // Over the hero image: transparent bar with white text. Everywhere else (or after scrolling): solid white.
  const overlay = isHome && !scrolled && !open;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50 [--g:1.25rem] sm:[--g:2.5rem] lg:[--g:calc(max(0px,(100vw-1840px)/2)+5rem)]">
      {/* Logo block (hangs across both rows, like the reference) */}
      <Link
        href="/"
        aria-label={`${site.name} – home`}
        className="absolute left-[var(--g)] top-0 z-10 flex h-[88px] w-[104px] flex-col items-center justify-center gap-1 rounded-b-2xl bg-white shadow-xl shadow-ink/20  sm:h-[112px] sm:w-[200px]"
      >
        <Image src="/brand/logo.png" alt="" width={64} height={64} priority className="h-14 w-14 sm:h-[68px] sm:w-[68px]" />
        <span className="hidden text-center text-[0.62rem] font-extrabold uppercase leading-tight tracking-wider text-ink sm:block">
          ACT Vocational<br />Rehabilitation Centre
        </span>
      </Link>

      {/* Row 1: location strip */}
      <div
        className={cn(
          "transition-colors duration-300",
          overlay ? "border-b border-white/20 bg-transparent text-white" : "bg-ink text-white",
        )}
      >
        <div className="mx-auto flex h-11 max-w-none items-center justify-end gap-6 pl-[calc(var(--g)+118px)] pr-[var(--g)] sm:pl-[calc(var(--g)+230px)]">
          <p className="hidden min-w-0 flex-1 items-center gap-2 truncate text-xs font-semibold uppercase tracking-wide md:flex lg:text-[0.8rem]">
            <FaMapMarkerAlt aria-hidden className="shrink-0" />
            <span className="truncate">Edathanattukara – Alanallur – Palakkad – Kerala – Chirattakulam</span>
          </p>
          <a
            href={`tel:${site.phones[0].tel}`}
            className="ml-auto flex shrink-0 items-center gap-2 text-sm font-bold uppercase"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-xs"><FaPhoneAlt aria-hidden /></span>
            Call now
          </a>
        </div>
      </div>

      {/* Row 2: navigation */}
      <div
        className={cn(
          "transition-colors duration-300",
          overlay ? "bg-transparent" : "bg-white shadow-[0_4px_24px_rgba(27,37,112,0.12)]",
        )}
      >
        <div className="mx-auto flex h-[44px] max-w-none items-center justify-end pl-[calc(var(--g)+118px)] pr-[var(--g)] sm:h-[68px] sm:pl-[calc(var(--g)+230px)] lg:justify-start">
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "relative px-5 py-2 text-[0.95rem] font-semibold uppercase tracking-wide transition-colors",
                  overlay ? "text-white hover:text-white/80" : "text-ink hover:text-brand",
                )}
              >
                {item.label}
                {isActive(item.href) && (
                  <motion.span layoutId="nav-underline" className="absolute inset-x-5 bottom-0 h-[3px] rounded-full bg-accent" />
                )}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "grid h-10 w-10 place-items-center rounded-full text-xl lg:hidden",
              overlay ? "text-white" : "text-ink",
            )}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden bg-white shadow-xl lg:hidden"
          >
            <ul className="flex flex-col px-5 pb-5 pt-14 sm:pt-4">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-base font-semibold uppercase tracking-wide",
                      isActive(item.href) ? "bg-brand-soft text-brand" : "text-ink hover:bg-brand-soft",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
