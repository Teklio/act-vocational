import { FaHandHoldingHeart, FaHandsHelping, FaHeart } from "react-icons/fa";

/** Large, faint decorative icons for section backgrounds. Purely visual. */
export default function Watermark({ tone = "brand" }: { tone?: "brand" | "light" }) {
  const c = tone === "light" ? "text-white/[0.07]" : "text-brand/[0.06]";
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      <FaHandHoldingHeart className={`absolute -left-10 top-10 h-64 w-64 -rotate-12 ${c}`} />
      <FaHandsHelping className={`absolute -right-12 bottom-8 h-80 w-80 rotate-6 ${c}`} />
      <FaHeart className={`absolute right-1/3 top-6 h-28 w-28 rotate-12 ${c}`} />
    </div>
  );
}
