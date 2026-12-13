import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaAward, FaGraduationCap, FaHandsHelping, FaHeart, FaHome, FaPhoneAlt, FaTape, FaUsers } from "react-icons/fa";
import FadeIn from "@/components/FadeIn";
import Hero from "@/components/Hero";
import FramedImage from "@/components/FramedImage";
import Watermark from "@/components/Watermark";
import { programmeIcons as icons } from "@/components/programmeIcons";
import Counter from "@/components/Counter";
import SectionHeading from "@/components/SectionHeading";
import { gallery, programmes, recognitions, site, stats } from "@/data/site";

export default function Home() {
  return (
    <>
      <Hero />

      {/* STATS */}
      <section aria-label="Our impact in numbers" className="bg-brand">
        <dl className="mx-auto grid max-w-[1840px] grid-cols-2 gap-y-8 px-5 py-12 sm:px-10 lg:px-20 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <dd className="text-4xl font-extrabold text-white sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
              <dt className="mt-2 text-sm font-semibold uppercase tracking-wider text-white/75">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ABOUT */}
      <section className="relative isolate overflow-hidden">
        <Watermark />
        <div className="mx-auto grid max-w-[1840px] items-center gap-14 px-5 py-24 sm:px-10 lg:px-20 lg:grid-cols-2">
          <FadeIn>
            <FramedImage src="/gallery/act-07.jpg" alt="Trainees of ACT in maroon shirts, smiling together" />
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-accent">
              <span className="h-0.5 w-6 rounded bg-accent" aria-hidden /> About the foundation
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              A trust that walks beside those who need it most
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">
              {site.trust} was founded in {site.founded} with one aim: to bring people who are left
              behind in society to the front. In 2021 the trust opened the{" "}
              <strong className="text-ink">ACT Vocational Rehabilitation Training Centre</strong> and
              the <strong className="text-ink">Pakal Veedu</strong> day-care home for differently abled
              people.
            </p>
            <ul className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                { icon: FaUsers, t: "77 members", d: "50 men and 27 women in our family" },
                { icon: FaGraduationCap, t: "25 trainees", d: "Learning job skills at the centre" },
                { icon: FaHome, t: "Pakal Veedu", d: "Day-care and daily support" },
                { icon: FaAward, t: "Recognised", d: "OCB & RPWD approved" },
              ].map((f) => (
                <li key={f.t} className="flex items-start gap-3 rounded-2xl bg-brand-soft p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-lg text-white">
                    <f.icon aria-hidden />
                  </span>
                  <span className="leading-tight">
                    <span className="block font-bold text-ink">{f.t}</span>
                    <span className="text-sm text-ink/65">{f.d}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              Read our full report <FaArrowRight aria-hidden />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* PROGRAMMES */}
      <section className="bg-brand-soft py-14 sm:py-16">
        <div className="mx-auto max-w-[1840px] px-5 sm:px-10 lg:px-20">
          <SectionHeading
            eyebrow="What we teach"
            title="Hands-on training that leads to independence"
            text="Under our vocational trainer, trainees learn practical skills they can be proud of, and the products they make help sustain the centre."
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programmes.map((p, i) => {
              const Icon = icons[p.icon] ?? FaTape;
              return (
                <li key={p.title} className="list-none"><FadeIn delay={(i % 3) * 0.1} className="h-full"><div className="h-full rounded-3xl bg-white p-6 shadow-md shadow-brand/10 transition hover:-translate-y-1.5 hover:shadow-xl">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-xl text-white"><Icon aria-hidden /></span>
                    <h3 className="mt-4 text-xl font-extrabold">{p.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink/70">{p.text}</p></div></FadeIn></li>
              );
            })}
          </ul>
        </div>
      </section>

        {/* VIDEO */}
      <section className="bg-ink py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-10 lg:px-20">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-white/70">See our centre</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Life at ACT, in motion</h2>
          </FadeIn>
          <FadeIn delay={0.1} className="mt-10">
            <video
              controls
              preload="metadata"
              playsInline
              className="aspect-video w-full rounded-3xl bg-black shadow-2xl"
              aria-label="Video about the ACT Vocational Rehabilitation Training Centre"
            >
              <source src="/video/video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </FadeIn>
        </div>
      </section>


      {/* DETAILS / RECOGNITION */}
      <section className="mx-auto max-w-[1840px] px-5 py-14 sm:px-10 sm:py-16 lg:px-20">
        <SectionHeading
          eyebrow="Trust & transparency"
          title="Officially recognised and registered"
          text="We work under government recognition so that donors, families and well-wishers can trust every rupee and every hour."
        />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {recognitions.map((r, i) => (
            <li key={r.title} className="list-none"><FadeIn delay={(i % 2) * 0.1} className="h-full"><div className="flex h-full gap-4 rounded-3xl border border-brand/15 p-5 sm:p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-xl text-accent"><FaAward aria-hidden /></span>
                <div>
                  <h3 className="text-lg font-extrabold">{r.title}</h3>
                  <p className="mt-1 font-bold text-brand">{r.number}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{r.note}</p></div></div></FadeIn></li>
          ))}
        </ul>
      </section>

    
      {/* GALLERY PREVIEW */}
      <section className="mx-auto max-w-[1840px] px-5 py-24 sm:px-10 lg:px-20">
        <SectionHeading eyebrow="Moments" title="Smiles from our community" />
        <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[gallery[0], gallery[2], gallery[4], gallery[6]].map((g, i) => (
            <li key={g.src} className="list-none"><FadeIn delay={i * 0.08}><div className="overflow-hidden rounded-2xl shadow-md shadow-brand/10">
                <Image src={g.src} alt={g.alt} width={g.width} height={g.height} quality={90} sizes="(min-width:1024px) 22vw, 45vw" className="aspect-square w-full object-cover transition duration-500 hover:scale-105" /></div></FadeIn></li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link href="/gallery" className="inline-flex items-center gap-2 rounded-full border-2 border-brand px-7 py-3.5 font-bold text-brand transition hover:bg-brand hover:text-white">
            View full gallery <FaArrowRight aria-hidden />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 sm:px-10 lg:px-20">
        <FadeIn className="mx-auto max-w-[1840px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand to-ink px-8 py-16 text-center text-white sm:px-16">
          <FaHandsHelping className="mx-auto text-4xl text-white/80" aria-hidden />
          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold !text-white sm:text-4xl">
            Your support lets someone learn, earn and smile.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Every contribution, big or small, goes towards training, care and a better tomorrow for our members.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/help" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-accent transition hover:-translate-y-0.5 hover:bg-accent-soft">
              <FaHeart aria-hidden /> Donate now
            </Link>
            <a href={`tel:${site.phones[0].tel}`} className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 px-7 py-4 font-bold text-white transition hover:bg-white/10">
              <FaPhoneAlt aria-hidden /> {site.phones[0].display}
            </a>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
