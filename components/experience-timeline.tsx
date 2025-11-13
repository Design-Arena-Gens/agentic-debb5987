import { experience } from "@/lib/data";

const ExperienceTimeline = () => (
  <div className="relative">
    <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary-500/60 via-slate-800 to-slate-900 md:left-1/2" />
    <div className="space-y-12">
      {experience.map((role, index) => (
        <article
          key={role.company}
          className={`card relative md:w-[calc(50%-1.5rem)] ${
            index % 2 === 0 ? "md:ml-auto" : "md:mr-auto md:mt-16"
          }`}
        >
          <div className="flex items-center justify-between text-sm text-primary-200">
            <span className="font-medium">{role.company}</span>
            <span>{role.period}</span>
          </div>
          <h3 className="mt-3 text-xl font-semibold text-white">{role.role}</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {role.achievements.map((achievement) => (
              <li key={achievement} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary-400" />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
          <span className="absolute left-[-2.35rem] top-8 hidden h-3 w-3 rounded-full border-2 border-slate-950 bg-primary-500 md:block" />
          <span className="absolute right-[-2.35rem] top-8 hidden h-3 w-3 rounded-full border-2 border-slate-950 bg-primary-500 md:block md:rotate-180" />
        </article>
      ))}
    </div>
  </div>
);

export default ExperienceTimeline;
