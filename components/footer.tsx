import Link from "next/link";

const Footer = () => (
  <footer className="border-t border-slate-900/80 bg-slate-950">
    <div className="section-wrapper flex flex-col gap-4 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
      <p>© {new Date().getFullYear()} Avery Cole. Crafted in Next.js.</p>
      <nav className="flex flex-wrap items-center gap-4">
        <Link href="#projects" className="hover:text-primary-200">
          Projects
        </Link>
        <Link href="#services" className="hover:text-primary-200">
          Services
        </Link>
        <Link href="#experience" className="hover:text-primary-200">
          Experience
        </Link>
        <Link href="#contact" className="hover:text-primary-200">
          Contact
        </Link>
      </nav>
    </div>
  </footer>
);

export default Footer;
