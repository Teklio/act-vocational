import { FaEnvelope, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { site } from "@/data/site";

export default function StickyContact() {
  const btn = "grid h-11 w-11 place-items-center rounded-full text-xl text-white shadow-md transition hover:scale-105 sm:h-[52px] sm:w-[52px] sm:text-2xl";
  return (
    <aside
      aria-label="Quick contact"
      className="fixed right-0 top-1/2 z-40 flex -translate-y-1/2 flex-col gap-2 rounded-l-2xl bg-white/95 p-1.5 shadow-xl shadow-ink/25 backdrop-blur"
    >
      <a
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        title="WhatsApp"
        aria-label="Chat on WhatsApp"
        className={`${btn} bg-[#25D366] text-2xl sm:text-3xl`}
      >
        <FaWhatsapp aria-hidden />
      </a>
      <a
        href={`tel:${site.phones[2].tel}`}
        title={`Call ${site.phones[2].display}`}
        aria-label={`Call ${site.phones[2].display}`}
        className={`${btn} bg-brand`}
      >
        <FaPhoneAlt aria-hidden />
      </a>
      <a href={`mailto:${site.email}`} title="Send Mail" aria-label="Send mail" className={`${btn} bg-accent`}>
        <FaEnvelope aria-hidden />
      </a>
    </aside>
  );
}
