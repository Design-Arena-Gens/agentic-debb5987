import { skills } from "@/lib/data";

const SkillGrid = () => (
  <div className="grid gap-6 md:grid-cols-3">
    {skills.map((group) => (
      <div key={group.category} className="card space-y-4">
        <h3 className="text-lg font-semibold text-white">{group.category}</h3>
        <ul className="space-y-2 text-sm text-slate-300">
          {group.items.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-400" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

export default SkillGrid;
