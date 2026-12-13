import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaGraduationCap, FaHome } from "react-icons/fa";
import PageHeader from "@/components/PageHeader";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";
import Watermark from "@/components/Watermark";
import { programmes } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Vocational training, day-care and community support for differently abled people at ACT Vocational Rehabilitation Training Centre, Palakkad.",
};

const main = [
  { icon: FaGraduationCap, img: "/gallery/act-07.jpg", alt: "Trainees of the vocational centre in ACT shirts", title: "Vocational Rehabilitation Training", text: "A structured training centre for 25 trainees, registered under the RPWD Act, where each person learns a practical skill at their own pace." },
  { icon: FaHome, img: "/gallery/act-02.jpg", alt: "Pakal Veedu members on an outing", title: "Pakal Veedu (Day-care Home)", text: "A safe, caring day-care home recognised by the Orphanage Control Board for up to 100 members, with daily support and activities." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title="How we support our members" text="Training, care and community, all under one roof, for intellectually and physically challenged people." />

      <section className="relative isolate overflow-hidden">
        <Watermark />
        <div className="mx-auto max-w-[1840px] px-5 py-20 sm:px-10 lg:px-20">
          <ul className="grid gap-8 md:grid-cols-2">
            {main.map((m, i) => (
              <li key={m.title} className="list-none">
                <FadeIn delay={i * 0.1} className="h-full">
                  <div className="h-full overflow-hidden rounded-3xl bg-ink text-white shadow-xl shadow-ink/20">
                    <div className="relative">
                      <Image src={m.img} alt={m.alt} width={2000} height={1500} quality={90} sizes="(min-width:768px) 45vw, 100vw" className="aspect-[16/9] w-full object-cover" />
                      <span className="absolute -bottom-8 left-8 grid h-16 w-16 place-items-center rounded-2xl bg-accent text-3xl shadow-lg ring-4 ring-ink"><m.icon aria-hidden /></span>
                    </div>
                    <div className="px-8 pb-9 pt-14">
                      <h2 className="text-2xl font-semibold text-white">{m.title}</h2>
                      <p className="mt-3 leading-relaxed text-white/80">{m.text}</p>
                    </div>
                  </div>
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brand-soft py-20">
        <div className="mx-auto max-w-[1840px] px-5 sm:px-10 lg:px-20">
          <SectionHeading eyebrow="Skill training" title="What our trainees learn" text="Guided by our vocational trainer, with products made by the trainees helping to sustain the centre." />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programmes.map((p, i) => {
              return (
                <li key={p.title} className="list-none">
                  <FadeIn delay={(i % 3) * 0.1} className="h-full">
                    <div className="h-full overflow-hidden rounded-3xl bg-white shadow-md shadow-brand/10 transition hover:-translate-y-1.5 hover:shadow-xl">
                      <Image src={`/services/${p.icon}.jpg`} alt={p.title} width={1200} height={750} quality={90} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" className="aspect-[8/5] w-full object-cover" />
                      <div className="p-7">
                        <h3 className="text-xl font-semibold">{p.title}</h3>
                        <p className="mt-2 leading-relaxed text-ink/70">{p.text}</p>
                      </div>
                    </div>
                  </FadeIn>
                </li>
              );
            })}
          </ul>
          <div className="mt-12 text-center">
            <Link href="/help" className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 font-semibold text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:bg-accent-dark">
              Support our services <FaArrowRight aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
