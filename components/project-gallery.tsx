import Image from "next/image";
import Link from "next/link";

import { projects } from "@/lib/data";

const ProjectGallery = () => (
  <div className="grid gap-6 lg:grid-cols-3">
    {projects.map((project) => (
      <article key={project.title} className="card flex flex-col">
        <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-slate-800/60">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition duration-700 hover:scale-105"
          />
        </div>
        <div className="mt-6 space-y-3">
          <h3 className="text-xl font-semibold text-white">{project.title}</h3>
          <p className="text-sm text-slate-300">{project.description}</p>
        </div>
        <dl className="mt-6 grid gap-2 text-xs text-slate-400">
          {project.metrics.map((metric) => (
            <div key={metric} className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/40 px-3 py-2 text-slate-200">
              <dt className="sr-only">Metric</dt>
              <dd>{metric}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium text-primary-200">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-primary-500/30 bg-primary-500/10 px-3 py-1"
            >
              {tech}
            </span>
          ))}
        </div>
        <Link
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary-300 transition hover:text-primary-200"
        >
          View case study →
        </Link>
      </article>
    ))}
  </div>
);

export default ProjectGallery;
