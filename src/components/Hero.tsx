"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaAward, FaHandHoldingHeart } from "react-icons/fa";
import { recognitions } from "@/data/site";

const slides = [
  { src: "/gallery/act-01.jpg", alt: "Trainees and staff gathered at the centre", title: "Skills, dignity and a brighter future", text: "Vocational training and daily care for differently abled people in Edathanattukara, Palakkad." },
  { src: "/gallery/act-07.jpg", alt: "Trainees in maroon ACT shirts", title: "Learning to earn, with pride", text: "Crafts, stitching, embroidery, doormats and more, taught by our vocational trainer." },
  { src: "/gallery/act-02.jpg", alt: "Trainees on an outing", title: "A family that grows together", text: "77 members, 50 men and 27 women, supported by Abhayam Charitable Trust since 2005." },
  { src: "/gallery/act-06.jpg", alt: "The ACT community seated together", title: "Your help changes a life", text: "Donate, volunteer or buy our products and stand beside someone who needs it most." },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [reduce, i]);

  const s = slides[i];

  return (
    <section className="relative isolate flex min-h-[640px] h-[100svh] max-h-[960px] flex-col overflow-hidden bg-ink text-white" aria-roledescription="carousel" aria-label="Highlights">
      <AnimatePresence initial={false}>
        <motion.div
          key={s.src}
          className="absolute inset-0 -z-10"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <Image src={s.src} alt={s.alt} fill priority={i === 0} quality={90} sizes="100vw" className="object-cover" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/65 via-ink/15 to-ink/80" aria-hidden />

      {/* headline */}
      <div className="mx-auto flex w-full max-w-[1840px] flex-1 items-end px-5 pb-10 pt-44 sm:px-10 lg:px-20">
        <div className="max-w-2xl" aria-live="polite">
          <motion.div key={i} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80">
              <span className="h-0.5 w-8 bg-accent" aria-hidden /> Abhayam Charitable Trust
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] sm:text-5xl lg:text-6xl">{s.title}</h1>
            <p className="mt-4 max-w-xl text-lg text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]">{s.text}</p>
          </motion.div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/help" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-accent-dark">
              <FaHandHoldingHeart aria-hidden /> Help us today
            </Link>
            <Link href="/about" className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-7 py-3.5 font-semibold text-white transition hover:bg-white hover:text-ink">
              Our story <FaArrowRight aria-hidden />
            </Link>
          </div>
        </div>
      </div>

      {/* recognition strip */}
      <div className="bg-white/15 backdrop-blur-md">
        <div className="mx-auto max-w-[1840px] px-5 py-5 sm:px-10 lg:px-20">
          <h2 className="mb-3 text-xl font-medium text-white sm:text-2xl">Approvals &amp; Recognition</h2>
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {recognitions.map((r) => (
              <li key={r.title} className="flex items-center gap-3 rounded-xl bg-white/90 px-4 py-3 text-ink">
                <FaAward className="shrink-0 text-2xl text-accent" aria-hidden />
                <span className="min-w-0 leading-tight">
                  <span className="block truncate text-[0.7rem] font-semibold uppercase tracking-wide text-ink/60">{r.title}</span>
                  <span className="block truncate text-sm font-bold">{r.number}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* dots */}
      <div className="flex justify-center gap-3 bg-ink/60 py-3" role="tablist" aria-label="Choose slide">
        {slides.map((sl, n) => (
          <button
            key={sl.src}
            role="tab"
            aria-selected={n === i}
            aria-label={`Slide ${n + 1}`}
            onClick={() => setI(n)}
            className={`h-3 w-3 rounded-full transition ${n === i ? "scale-110 bg-accent" : "bg-white hover:bg-white/70"}`}
          />
        ))}
      </div>
    </section>
  );
}
