"use client";

import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/hooks";
import { cn } from "@/lib/cn";

interface ThemeToggleProps {
  label: string;
  className?: string;
}

export function ThemeToggle({ label, className }: ThemeToggleProps) {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => toggleTheme()}
      aria-label={label}
      title={label}
      className={cn(
        "border-border text-foreground hover:border-accent hover:text-accent inline-flex size-10 items-center justify-center rounded-full border transition-colors",
        className,
      )}
    >
      {/* Visibilidad por CSS (dark:), no por estado de React: ver useTheme.ts */}
      <Sun className="block size-5 dark:hidden" aria-hidden="true" />
      <Moon className="hidden size-5 dark:block" aria-hidden="true" />
    </button>
  );
}
