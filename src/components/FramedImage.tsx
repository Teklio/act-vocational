import Image from "next/image";
import { FaHandHoldingHeart } from "react-icons/fa";

/** Photo in a white frame with an offset gradient block behind it and a round icon badge. */
export default function FramedImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative mx-auto w-full max-w-xl pb-6 pl-6 pr-6 pt-6">
      <div className="absolute right-0 top-0 h-[85%] w-[85%] rounded-3xl bg-gradient-to-br from-accent to-accent-dark" aria-hidden />
      <div className="absolute bottom-0 left-0 h-24 w-24 rounded-3xl bg-brand/15" aria-hidden />
      <div className="relative rounded-2xl bg-white p-3 shadow-2xl shadow-ink/20">
        <Image
          src={src}
          alt={alt}
          width={2000}
          height={1500}
          quality={90}
          sizes="(min-width:1024px) 40vw, 90vw"
          className="aspect-[5/4] w-full rounded-lg object-cover"
        />
      </div>
      <span
        className="absolute -left-1 bottom-10 grid h-24 w-24 place-items-center rounded-full bg-accent text-4xl text-white shadow-xl ring-8 ring-white sm:-left-4"
        aria-hidden
      >
        <FaHandHoldingHeart />
      </span>
    </div>
  );
}
