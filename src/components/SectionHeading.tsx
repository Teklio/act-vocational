import FadeIn from "./FadeIn";
import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <FadeIn className={cn(align === "center" ? "mx-auto text-center" : "text-left", "max-w-2xl", className)}>
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-accent">
          <span className="h-0.5 w-6 rounded bg-accent" aria-hidden /> {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed text-ink/70 sm:text-lg">{text}</p>}
    </FadeIn>
  );
}
