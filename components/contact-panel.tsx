'use client';

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FormEvent } from "react";

const ContactPanel = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");
    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.open(`mailto:hello@averycole.dev?subject=${subject}&body=${body}`, "_blank");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr,1fr]">
      <div className="card space-y-6">
        <h3 className="text-xl font-semibold text-white">Let&apos;s create together</h3>
        <p className="text-sm text-slate-300">
          Share a challenge, a spark, or a product vision. I take on a limited number of
          high-impact engagements each quarter to stay deeply involved with every build.
        </p>
        <ul className="space-y-4 text-sm text-slate-300">
          <li className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-primary-300" />
            <Link href="mailto:hello@averycole.dev" className="hover:text-primary-200">
              hello@averycole.dev
            </Link>
          </li>
          <li className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-primary-300" />
            <Link href="tel:+14045551234" className="hover:text-primary-200">
              +1 (404) 555-1234
            </Link>
          </li>
          <li className="flex items-center gap-3 text-slate-400">
            <MapPin className="h-5 w-5 text-primary-300" />
            Remote — Atlanta, GA
          </li>
        </ul>
      </div>
      <form onSubmit={handleSubmit} className="card space-y-5">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-slate-200">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/40"
            placeholder="Ada Lovelace"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-slate-200">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            required
            className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/40"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="message" className="text-sm font-medium text-slate-200">
            Project details
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/40"
            placeholder="Tell me about your timeline, goals, and success metrics."
          />
        </div>
        <button
          type="submit"
          className="inline-flex w-full justify-center rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-400"
        >
          Book an intro call
        </button>
      </form>
    </div>
  );
};

export default ContactPanel;
