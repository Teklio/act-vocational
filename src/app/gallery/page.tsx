import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import GalleryGrid from "@/components/GalleryGrid";
import { gallery } from "@/data/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of trainees, staff and well-wishers at ACT Vocational Rehabilitation Training Centre.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Moments from our centre"
        text="Celebrations, outings, programmes and everyday life with our trainees and well-wishers."
      />
      <section className="mx-auto max-w-[1840px] px-5 py-16 sm:px-10 lg:px-20">
        <GalleryGrid items={gallery} />
      </section>
    </>
  );
}
