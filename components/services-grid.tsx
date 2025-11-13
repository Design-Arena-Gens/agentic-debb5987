import { services } from "@/lib/data";
import { LucideIcon, Palette, Settings2, Sparkles } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  "Product Engineering": Sparkles,
  "Design Systems": Palette,
  "Performance Audits": Settings2
};

const ServicesGrid = () => (
  <div className="grid gap-6 md:grid-cols-3">
    {services.map((service) => {
      const Icon = iconMap[service.title] ?? Sparkles;
      return (
        <article key={service.title} className="card space-y-4">
          <Icon className="h-9 w-9 text-primary-300" />
          <h3 className="text-lg font-semibold text-white">{service.title}</h3>
          <p className="text-sm text-slate-300">{service.description}</p>
          <ul className="space-y-2 text-sm text-slate-400">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      );
    })}
  </div>
);

export default ServicesGrid;
