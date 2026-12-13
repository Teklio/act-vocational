import type { Metadata } from "next";
import { FaClock, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import PageHeader from "@/components/PageHeader";
import FadeIn from "@/components/FadeIn";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact ACT Vocational Rehabilitation Training Centre, Edathanattukara, Palakkad: phone, email, address and map.",
};

export default function ContactPage() {
  const cards = [
    {
      icon: FaMapMarkerAlt,
      title: "Visit us",
      body: <address className="not-italic leading-relaxed">{site.address.join(", ")}</address>,
    },
    {
      icon: FaPhoneAlt,
      title: "Call us",
      body: (
        <ul className="space-y-1">
          {site.phones.map((p) => (
            <li key={p.tel}>
              <a href={`tel:${p.tel}`} className="font-semibold hover:text-brand">{p.display}</a>{" "}
              <span className="text-sm text-ink/50">({p.label})</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      icon: FaEnvelope,
      title: "Email us",
      body: <a href={`mailto:${site.email}`} className="break-all font-semibold hover:text-brand">{site.email}</a>,
    },
    {
      icon: FaClock,
      title: "Contact person",
      body: <p>{site.manager}, Manager</p>,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We would love to hear from you"
        text="Visit the centre, call us, or send a message. We usually reply within a day."
      />

      <section className="mx-auto grid max-w-[1840px] gap-10 px-5 py-16 sm:px-10 lg:px-20 lg:grid-cols-2">
        <div className="space-y-5">
          {cards.map((c, i) => (
            <FadeIn key={c.title} delay={i * 0.07}>
              <div className="flex gap-5 rounded-3xl border border-brand/15 p-6">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand text-xl text-white"><c.icon aria-hidden /></span>
                <div>
                  <h2 className="text-lg font-extrabold">{c.title}</h2>
                  <div className="mt-1 text-ink/80">{c.body}</div>
                </div>
              </div>
            </FadeIn>
          ))}
          <FadeIn delay={0.3}>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-bold text-white shadow-lg transition hover:-translate-y-0.5"
            >
              <FaWhatsapp aria-hidden /> Chat on WhatsApp
            </a>
          </FadeIn>
        </div>

        <FadeIn delay={0.1}>
          <div className="rounded-3xl bg-brand-soft p-7 sm:p-10">
            <h2 className="text-2xl font-extrabold">Send us a message</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-[1840px] px-5 pb-8 sm:px-10 lg:px-20">
        <FadeIn>
          <div className="overflow-hidden rounded-3xl border border-brand/15 shadow-lg shadow-brand/10">
            <iframe
              title="Map showing ACT Vocational Rehabilitation Training Centre"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[420px] w-full"
            />
          </div>
        </FadeIn>
      </section>
    </>
  );
}
