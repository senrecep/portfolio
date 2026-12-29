import { Icon } from "@/components/ui/Icon";
import type { SkillCategory } from "@/lib/i18n/content-loader";

interface SkillsProps {
  skills: string[] | SkillCategory[];
  translations: {
    title: string;
  };
}

function isCategoryList(
  skills: string[] | SkillCategory[],
): skills is SkillCategory[] {
  return typeof skills[0] === "object";
}

// Stack sheet: one hairline row per category, grouped as in the CV.
export function Skills({ skills, translations }: SkillsProps) {
  if (skills.length === 0) return null;

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="reveal container py-16 md:py-24"
    >
      <h2
        id="skills-title"
        className="pb-6 text-[2rem] font-semibold leading-tight tracking-display md:text-5xl"
      >
        {translations.title}
      </h2>
      {isCategoryList(skills) ? (
        <ul className="divide-y divide-line border-y border-line">
          {skills.map((category) => (
            <li
              key={category.name}
              className="grid gap-x-8 gap-y-3 py-5 md:grid-cols-[16rem_minmax(0,1fr)] md:py-6"
            >
              <h3 className="flex items-center gap-2.5 self-start text-[15px] font-semibold tracking-tight">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-line-strong text-primary">
                  <Icon name={category.icon} className="h-3.5 w-3.5" />
                </span>
                {category.name}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line px-2.5 py-1 text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-md border border-line px-2.5 py-1 font-mono text-xs"
            >
              {skill}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
