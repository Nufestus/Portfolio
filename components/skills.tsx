import { skillGroups } from "@/lib/skills";
import { UiIcon } from "./icons";

export function Skills() {
  return (
    <div className="skills-catalog" data-reveal>
      {skillGroups.map((group) => (
        <section
          className="skills-row"
          key={group.title}
          aria-labelledby={`skills-${group.icon}`}
        >
          <h4 id={`skills-${group.icon}`}>
            <UiIcon name={group.icon} size={22} />
            {group.title}
          </h4>
          <ul aria-label={group.title}>
            {group.items.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
