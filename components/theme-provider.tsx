"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Client wrapper around next-themes' provider so the root layout can stay a
 * server component. Toggles a `.dark` class on <html>; see app/globals.css.
 */
export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
