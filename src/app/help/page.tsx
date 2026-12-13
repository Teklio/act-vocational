import type { Metadata } from "next";
import Link from "next/link";
import {
  FaBoxOpen,
  FaHandHoldingHeart,
  FaHandsHelping,
  FaMobileAlt,
  FaPhoneAlt,
  FaShareAlt,
  FaUniversity,
  FaWhatsapp,
} from "react-icons/fa";
import PageHeader from "@/components/PageHeader";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";
import CopyButton from "@/components/CopyButton";
import { bankAccounts, donation, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Help & Donate",
  description:
    "Support ACT Vocational Rehabilitation Training Centre: donate via bank transfer or UPI, volunteer, buy our products or spread the word.",
};

const ways = [
  { icon: FaHandHoldingHeart, title: "Donate", text: "Contribute to training materials, daily care and running costs." },
  { icon: FaBoxOpen, title: "Buy our products", text: "Handmade crafts, doormats, phenyl, soap powder and pickles made by our trainees." },
  { icon: FaHandsHelping, title: "Volunteer", text: "Share your time or a skill. Teach, mentor or help at events." },
  { icon: FaShareAlt, title: "Spread the word", text: "Share our story so more people can learn about and support our members." },
];

export default function HelpPage() {
  return (
    <>
      <PageHeader
        eyebrow="Help us"
        title="Together we can change a life"
        text="Your kindness helps differently abled people learn skills, earn with pride and live with dignity."
      />

      {/* Account details: 3-column compact model */}
      <section className="bg-white py-14 sm:py-16" id="donate">
        <div className="mx-auto max-w-[1840px] px-5 sm:px-10 lg:px-20">
          <SectionHeading
            eyebrow="Account details"
            title="Direct bank & UPI support"
            text="All contributions go directly towards the care and vocational training of our members."
            align="left"
          />

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {bankAccounts.map((acc, idx) => (
              <FadeIn key={acc.accountNumber} delay={idx * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-brand/15 bg-white p-5 shadow-md shadow-brand/5">
                  <div className="flex items-center gap-3.5 border-b border-brand/10 pb-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand text-lg text-white">
                      <FaUniversity aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h2 className="truncate text-lg font-extrabold text-ink">{acc.bank}</h2>
                      <p className="truncate text-xs font-semibold text-ink/60">{acc.branch}</p>
                    </div>
                  </div>

                  <dl className="mt-3 divide-y divide-brand/10">
                    <div className="flex items-center justify-between gap-3 py-2.5">
                      <div className="min-w-0">
                        <dt className="text-[11px] font-bold uppercase tracking-wider text-accent">Account number</dt>
                        <dd className="mt-0.5 break-all text-base font-bold text-ink">{acc.accountNumber}</dd>
                      </div>
                      <CopyButton text={acc.accountNumber} label={`${acc.bank} account number`} />
                    </div>
                    <div className="flex items-center justify-between gap-3 py-2.5">
                      <div className="min-w-0">
                        <dt className="text-[11px] font-bold uppercase tracking-wider text-accent">IFSC code</dt>
                        <dd className="mt-0.5 break-all text-base font-bold text-ink">{acc.ifsc}</dd>
                      </div>
                      <CopyButton text={acc.ifsc} label={`${acc.bank} IFSC code`} />
                    </div>
                  </dl>
                </div>
              </FadeIn>
            ))}

            {/* UPI / Google Pay card */}
            <FadeIn delay={0.12} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-accent/20 bg-accent-soft/35 p-5 shadow-md shadow-brand/5">
                <div className="flex items-center gap-3.5 border-b border-accent/15 pb-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent text-lg text-white">
                    <FaMobileAlt aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-extrabold text-ink">UPI / Google Pay</h2>
                    <p className="truncate text-xs font-semibold text-ink/60">{site.trust}</p>
                  </div>
                </div>

                <dl className="mt-3 divide-y divide-accent/10">
                  <div className="flex items-center justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-accent">UPI ID</dt>
                      <dd className="mt-0.5 break-all text-base font-bold text-ink">{donation.upiId}</dd>
                    </div>
                    <CopyButton text={donation.upiId} label="UPI ID" />
                  </div>
                  <div className="flex items-center justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-accent">G-Pay</dt>
                      <dd className="mt-0.5 text-base font-bold text-ink">{donation.gpay}</dd>
                    </div>
                    <CopyButton text={donation.gpay} label="G-Pay number" />
                  </div>
                  <div className="flex items-center justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-accent">Phone</dt>
                      <dd className="mt-0.5 text-base font-bold text-ink">{donation.upiPhone}</dd>
                    </div>
                    <CopyButton text={donation.upiPhone} label="Phone number" />
                  </div>
                </dl>
              </div>
            </FadeIn>
          </div>

          {/* Horizontal contact strip */}
          <FadeIn delay={0.16} className="mt-6">
            <div className="flex flex-col gap-4 rounded-2xl bg-ink p-5 text-white sm:px-7 sm:py-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-xl font-extrabold !text-white">Prefer to talk first?</h2>
                <p className="mt-1 text-sm text-white/75">
                  Call or message us for a receipt, to donate in kind, or to visit the centre.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${site.phones[2].tel}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink hover:bg-brand-soft"
                >
                  <FaPhoneAlt aria-hidden /> Call {site.phones[2].display}
                </a>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white hover:brightness-95"
                >
                  <FaWhatsapp aria-hidden /> WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  More contact options
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Ways to help */}
      <section className="bg-brand-soft py-14 sm:py-16">
        <div className="mx-auto max-w-[1840px] px-5 sm:px-10 lg:px-20">
          <SectionHeading eyebrow="Ways to help" title="Every bit of support counts" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ways.map((w, i) => (
              <li key={w.title} className="list-none">
                <FadeIn delay={i * 0.06} className="h-full">
                  <div className="h-full rounded-2xl border border-brand/15 bg-white p-5 shadow-md shadow-brand/5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-brand/10">
                    <div className="flex items-center gap-3.5">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-lg text-accent">
                        <w.icon aria-hidden />
                      </span>
                      <h3 className="text-lg font-extrabold text-ink">{w.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink/70">{w.text}</p>
                  </div>
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
