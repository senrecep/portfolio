import {
  Brain,
  Circle,
  Cloud,
  Code,
  Database,
  type LucideIcon,
  Server,
} from "lucide-react";

// Only the icon names used in content/*/profile.json; add here when content adds one.
const icons: Record<string, LucideIcon> = {
  brain: Brain,
  cloud: Cloud,
  code: Code,
  database: Database,
  server: Server,
};

interface IconProps {
  name?: string;
  className?: string;
}

export function Icon({ name, className }: IconProps) {
  const Component = (name && icons[name]) || Circle;
  return <Component className={className} aria-hidden="true" />;
}
