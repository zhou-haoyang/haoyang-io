"use client";

import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

/**
 * Sun/moon button that flips between light and dark. Rendered by SiteNav in both
 * the desktop sidebar and the mobile top bar. Both icons are always rendered and
 * a `dark:` CSS scale-swap chooses which one shows, so the markup is identical on
 * server and client — no hydration mismatch and no mount guard needed.
 */
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle dark mode"
      className="relative"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun className="size-4 scale-100 transition-all dark:scale-0" />
      <Moon className="absolute inset-0 m-auto size-4 scale-0 transition-all dark:scale-100" />
    </Button>
  );
}
