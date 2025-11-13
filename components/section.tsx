import { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  eyebrow?: string;
  description?: string;
  children: ReactNode;
};

const Section = ({ id, title, eyebrow, description, children }: SectionProps) => (
  <section id={id} className="border-b border-slate-900/60 py-20">
    <div className="section-wrapper space-y-12">
      <header className="max-w-3xl space-y-4">
        {eyebrow ? (
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-300/80">
            {eyebrow}
          </span>
        ) : null}
        <h2 className="font-outfit text-3xl font-semibold text-white md:text-4xl">
          {title}
        </h2>
        {description ? <p className="text-slate-300">{description}</p> : null}
      </header>
      <div>{children}</div>
    </div>
  </section>
);

export default Section;
