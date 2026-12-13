import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-3 ${className}`} aria-label={`${site.name} – home`}>
      <Image src="/brand/logo.png" alt="" width={52} height={52} priority className="h-12 w-12 shrink-0" />
      <span className="leading-tight">
        <span className="block text-[0.95rem] font-extrabold tracking-tight text-ink sm:text-base">
          ACT Vocational Rehabilitation
        </span>
        <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-brand">
          Training Centre
        </span>
      </span>
    </Link>
  );
}
