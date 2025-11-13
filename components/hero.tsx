'use client';

import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/averycole",
    label: "GitHub"
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/averycole",
    label: "LinkedIn"
  },
  {
    icon: Mail,
    href: "mailto:hello@averycole.dev",
    label: "Email"
  }
];

const Hero = () => (
  <section
    id="home"
    className="grid-backdrop relative overflow-hidden border-b border-slate-800/60"
  >
    <div className="section-wrapper relative z-10 grid gap-16 py-20 lg:grid-cols-[1.2fr,1fr] lg:items-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/30 bg-primary-500/10 px-4 py-2 text-sm font-semibold text-primary-300">
          Crafting human-centered web experiences
        </span>
        <h1 className="font-outfit text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
          I build digital products that feel effortless.
        </h1>
        <p className="max-w-2xl text-lg text-slate-300">
          I&apos;m Avery Cole, a full-stack web developer blending thoughtful
          UX, modern frontend engineering, and scalable architecture. I help
          SaaS teams ship faster and delight their users.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-400"
          >
            View projects
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/avery-cole-resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-primary-400 hover:text-primary-200"
          >
            Download resume
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <Link
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/40 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-primary-400 hover:text-primary-200"
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative flex justify-center"
      >
        <div className="relative h-[420px] w-[320px] overflow-hidden rounded-[2.5rem] border border-slate-800/80 bg-slate-950/80 p-8 shadow-2xl shadow-primary-500/10">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary-500/20 via-slate-900 to-slate-950" />
          <Image
            src="https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=640&q=80"
            alt="Portrait of Avery Cole"
            fill
            className="object-cover object-center"
          />
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;
