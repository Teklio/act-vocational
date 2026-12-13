"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FaWhatsapp } from "react-icons/fa";
import { site } from "@/data/site";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().regex(/^[0-9+\-\s]{7,15}$/, "Enter a valid phone number"),
  message: z.string().min(10, "Please write a few words (10+ characters)"),
});
type Values = z.infer<typeof schema>;

const field =
  "mt-1.5 w-full rounded-xl border border-brand/20 bg-white px-4 py-3 text-ink placeholder:text-ink/40 focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  // No server needed: redirects to WhatsApp with the visitor's message pre-filled.
  const onSubmit = (v: Values) => {
    const text = encodeURIComponent(`Hello ACT Centre,\n\nName: ${v.name}\nPhone: ${v.phone}\nMessage: ${v.message}`);
    window.location.assign(`https://wa.me/${site.whatsapp}?text=${text}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div>
        <label htmlFor="name" className="text-sm font-bold text-ink">Your name</label>
        <input id="name" autoComplete="name" className={field} placeholder="Full name" {...register("name")} />
        {errors.name && <p className="mt-1 text-sm text-accent">{errors.name.message}</p>}
      </div>
      <div>
        <label htmlFor="phone" className="text-sm font-bold text-ink">Phone number</label>
        <input id="phone" type="tel" autoComplete="tel" className={field} placeholder="e.g. 94476 22794" {...register("phone")} />
        {errors.phone && <p className="mt-1 text-sm text-accent">{errors.phone.message}</p>}
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-bold text-ink">Message</label>
        <textarea id="message" rows={5} className={field} placeholder="How would you like to help or get in touch?" {...register("message")} />
        {errors.message && <p className="mt-1 text-sm text-accent">{errors.message.message}</p>}
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-bold text-white shadow-lg shadow-[#25D366]/25 transition hover:-translate-y-0.5 hover:brightness-95"
      >
        <FaWhatsapp className="text-lg" aria-hidden /> Send via WhatsApp
      </button>
      <p className="text-xs text-ink/50">This redirects to our WhatsApp number with your message pre-filled.</p>
    </form>
  );
}
