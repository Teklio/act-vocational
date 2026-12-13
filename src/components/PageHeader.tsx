import FadeIn from "./FadeIn";

export default function PageHeader({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-brand-soft">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/10 blur-2xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-accent/10 blur-2xl" aria-hidden />
      <div className="relative mx-auto max-w-[1840px] px-5 pb-16 pt-44 sm:px-10 lg:px-20 sm:pb-20 sm:pt-52">
        <FadeIn>
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-accent">
            <span className="h-0.5 w-6 rounded bg-accent" aria-hidden /> {eyebrow}
          </p>
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
          {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">{text}</p>}
        </FadeIn>
      </div>
    </section>
  );
}
