"use client"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  const isDark = resolvedTheme === "dark"
  const nextTheme = isDark ? "light" : "dark"

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setTheme(nextTheme)}
      aria-label={`Toggle theme (currently ${resolvedTheme ?? "system"})`}
      aria-pressed={isDark}
    >
      {isDark ? "Light mode" : "Dark mode"}
    </Button>
  )
}
