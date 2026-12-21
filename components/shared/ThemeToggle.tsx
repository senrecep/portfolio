"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ThemeToggleProps {
  labels: {
    toggle: string;
    light: string;
    dark: string;
    system: string;
  };
}

// Icons swap via the .dark/.light class only, so server and client markup match without a NoSSR gate.
export function ThemeToggle({ labels }: ThemeToggleProps) {
  const { setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={labels.toggle}
          className="relative grid h-8 w-8 place-items-center rounded-md border border-line text-muted-foreground transition-colors hover:border-line-strong hover:text-foreground"
        >
          <Sun className="hidden h-4 w-4 [.light_&]:block" aria-hidden="true" />
          <Moon className="h-4 w-4 [.light_&]:hidden" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          {labels.light}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          {labels.dark}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          {labels.system}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
