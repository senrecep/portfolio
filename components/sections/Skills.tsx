import { Icon } from "@/components/ui/Icon";
import { type SkillCategory, SkillLevel } from "@/lib/i18n/content-loader";
import { cn } from "@/lib/utils";

interface SkillsProps {
  skills: string[] | SkillCategory[];
  translations: {
    title: string;
  };
}

const levelDots: Record<SkillLevel, number> = {
  [SkillLevel.EXPERT]: 3,
  [SkillLevel.PROFICIENT]: 2,
  [SkillLevel.FAMILIAR]: 1,
};

function isCategoryList(
  skills: string[] | SkillCategory[],
): skills is SkillCategory[] {
  return typeof skills[0] === "object";
}

// Stack matrix: one hairline column per category, a 3-step level meter per item.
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
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {skills.map((category) => (
            <div key={category.name} className="bg-background p-5">
              <h3 className="flex items-center gap-2.5 border-b border-line pb-3 text-[15px] font-semibold tracking-tight">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-line-strong text-primary">
                  <Icon name={category.icon} className="h-3.5 w-3.5" />
                </span>
                {category.name}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="grid grid-cols-[1rem_minmax(0,1fr)_auto] items-start gap-2.5 text-sm"
                  >
                    <Icon
                      name={item.icon}
                      className="mt-0.5 h-4 w-4 text-muted-foreground"
                    />
                    <span className="leading-snug">{item.name}</span>
                    <span
                      className="mt-1.5 flex gap-1"
                      title={item.level}
                      aria-hidden="true"
                    >
                      {[1, 2, 3].map((step) => (
                        <span
                          key={step}
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            step <= (levelDots[item.levelType] ?? 1)
                              ? "bg-primary"
                              : "bg-line-strong",
                          )}
                        />
                      ))}
                    </span>
                    <span className="sr-only">{item.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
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
