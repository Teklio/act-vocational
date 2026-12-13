import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaEnvelope, FaHeart, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { nav, programmes, site } from "@/data/site";

const linkCls = "group inline-flex items-center gap-2 text-lg font-medium text-white/85 transition hover:translate-x-1 hover:text-white";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-brand text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/5" aria-hidden />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-ink/40" aria-hidden />

      {/* donate strip */}
      <div className="relative mx-auto max-w-[1840px] px-5 pt-14 sm:px-10 lg:px-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-white px-8 py-8 text-ink shadow-xl md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">Be the reason someone smiles today</h2>
            <p className="mt-1 text-lg text-ink/70">Your support helps our members learn, earn and live with dignity.</p>
          </div>
          <Link href="/help" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-accent-dark">
            <FaHeart aria-hidden /> Donate now
          </Link>
        </div>
      </div>

      <div className="relative mx-auto grid max-w-[1840px] gap-12 px-5 py-16 sm:px-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:px-20">
        <div>
          <Link href="/" className="inline-flex items-center gap-4" aria-label={`${site.name} – home`}>
            <span className="grid h-20 w-20 place-items-center rounded-full bg-white p-1.5">
              <Image src="/brand/logo.png" alt="" width={72} height={72} className="h-full w-full" />
            </span>
            <span className="text-lg font-semibold leading-tight">
              ACT Vocational<br />Rehabilitation Centre
            </span>
          </Link>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/80">
            Run by {site.trust} (Reg. No. {site.trustReg}). Helping differently abled people learn, earn and live with dignity.
          </p>
          <p className="mt-4 text-base font-semibold text-white/90">
            OCB No. {site.ocbNo} · RPWD No. {site.rpwdNo}
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-xl font-semibold text-white">Quick links</h2>
          <span className="mt-2 block h-1 w-12 rounded bg-accent" aria-hidden />
          <ul className="mt-6 space-y-4">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={linkCls}>
                  <FaArrowRight className="text-sm text-accent" aria-hidden /> {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xl font-semibold text-white">What we teach</h2>
          <span className="mt-2 block h-1 w-12 rounded bg-accent" aria-hidden />
          <ul className="mt-6 space-y-4">
            {programmes.map((p) => (
              <li key={p.title}>
                <Link href="/services" className={linkCls}>
                  <FaArrowRight className="text-sm text-accent" aria-hidden /> {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white">Reach us</h2>
          <span className="mt-2 block h-1 w-12 rounded bg-accent" aria-hidden />
          <ul className="mt-6 space-y-5 text-lg text-white/90">
            <li className="flex gap-3">
              <FaMapMarkerAlt className="mt-1.5 shrink-0 text-accent" aria-hidden />
              <address className="not-italic leading-relaxed">{site.address.join(", ")}</address>
            </li>
            <li className="flex gap-3">
              <FaPhoneAlt className="mt-1.5 shrink-0 text-accent" aria-hidden />
              <span className="flex flex-col gap-1">
                {site.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="font-medium hover:text-white hover:underline">
                    {p.display}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <FaEnvelope className="mt-1.5 shrink-0 text-accent" aria-hidden />
              <a href={`mailto:${site.email}`} className="break-all font-medium hover:text-white hover:underline">
                {site.email}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-base font-semibold text-white hover:brightness-95">
                <FaWhatsapp aria-hidden /> Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/15 bg-ink/50 py-5 text-center text-base text-white/80">
        © {site.name}. Serving the community since {site.founded}.
      </div>
    </footer>
  );
}
