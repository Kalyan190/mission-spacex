"use client"

import * as React from "react"
import { Filters, type FiltersState } from "@/components/filters"
import { LaunchList } from "@/components/launch-list"
import { FavoritesProvider } from "./favorites-context"
import { ThemeToggle } from "@/components/theme-toggle"

function rangeYearsFrom(start: number, end: number) {
  const years: string[] = []
  for (let y = end; y >= start; y--) years.push(String(y))
  return years
}

export default function MissionExplorer() {
  const [filters, setFilters] = React.useState<FiltersState>({
    search: "",
    year: "",
    successOnly: false,
    favoritesOnly: false,
  })

  const years = React.useMemo(() => {
    // SpaceX first orbital attempt 2006 → current year
    return rangeYearsFrom(2006, new Date().getFullYear())
  }, [])

  return (
    <FavoritesProvider>
      <main className="container mx-auto max-w-6xl space-y-6 p-4 md:p-6">
        <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <h1 className="text-balance text-2xl font-semibold md:text-3xl">SpaceX Mission Explorer</h1>
            <p className="text-muted-foreground">Browse, search, and favorite SpaceX missions.</p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </header>

        <Filters years={years} value={filters} onChange={setFilters} />

        <section aria-labelledby="results-title" className="space-y-3">
          <h2 id="results-title" className="sr-only">
            Launch results
          </h2>
          <LaunchList filters={filters} />
        </section>
      </main>
    </FavoritesProvider>
  )
}
