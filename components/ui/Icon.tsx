import {
  Blocks,
  Bot,
  Brain,
  Circle,
  Cloud,
  Code,
  Code2,
  Container,
  Database,
  GitBranch,
  Leaf,
  type LucideIcon,
  MessageSquare,
  Monitor,
  Search,
  Server,
  Share2,
  Ship,
  Sparkles,
  TrendingDown,
  Triangle,
  Workflow,
  Zap,
} from "lucide-react";

// Only the icon names used in content/*/profile.json; add here when content adds one.
const icons: Record<string, LucideIcon> = {
  blocks: Blocks,
  bot: Bot,
  brain: Brain,
  cloud: Cloud,
  code: Code,
  "code-2": Code2,
  container: Container,
  database: Database,
  "git-branch": GitBranch,
  leaf: Leaf,
  "message-square": MessageSquare,
  monitor: Monitor,
  search: Search,
  server: Server,
  "share-2": Share2,
  ship: Ship,
  sparkles: Sparkles,
  "trending-down": TrendingDown,
  triangle: Triangle,
  workflow: Workflow,
  zap: Zap,
};

interface IconProps {
  name?: string;
  className?: string;
}

export function Icon({ name, className }: IconProps) {
  const Component = (name && icons[name]) || Circle;
  return <Component className={className} aria-hidden="true" />;
}
