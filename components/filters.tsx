"use client"

import * as React from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export type FiltersState = {
  search: string
  year: string // "" or "YYYY"
  successOnly: boolean
  favoritesOnly: boolean
}

type FiltersProps = {
  className?: string
  years: string[] // distinct year options
  value: FiltersState
  onChange: (next: FiltersState) => void
}

function useDebounced<T>(value: T, delay = 400) {
  const [debounced, setDebounced] = React.useState(value)
  React.useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])
  return debounced
}

export function Filters({ className, years, value, onChange }: FiltersProps) {
  const [search, setSearch] = React.useState(value.search)
  const debouncedSearch = useDebounced(search, 400)

  React.useEffect(() => {
    if (debouncedSearch !== value.search) {
      onChange({ ...value, search: debouncedSearch })
    }
    
  }, [debouncedSearch])

  return (
    <section className={cn("w-full rounded-lg border bg-card p-4", className)} aria-label="Launch filters">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-2 md:w-1/2">
          <Label htmlFor="search">Search by mission name</Label>
          <Input
            id="search"
            placeholder="e.g., Starlink"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search by mission name"
          />
        </div>

        <div className="flex flex-wrap items-end gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="year">Launch year</Label>
            <select
              id="year"
              className="h-10 rounded-md border bg-background px-3 text-sm"
              value={value.year}
              onChange={(e) => onChange({ ...value, year: e.target.value })}
              aria-label="Filter by launch year"
            >
              <option value="">All years</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <Switch
              id="successOnly"
              checked={value.successOnly}
              onCheckedChange={(checked) => onChange({ ...value, successOnly: Boolean(checked) })}
              aria-checked={value.successOnly}
              aria-label="Show only successful launches"
            />
            <Label htmlFor="successOnly">Successful</Label>
          </div>

          <div className="flex items-center gap-2">
            <Switch
              id="favoritesOnly"
              checked={value.favoritesOnly}
              onCheckedChange={(checked) => onChange({ ...value, favoritesOnly: Boolean(checked) })}
              aria-checked={value.favoritesOnly}
              aria-label="Show only favorites"
            />
            <Label htmlFor="favoritesOnly">Favorites</Label>
          </div>

          <Button
            variant="secondary"
            onClick={() => {
              setSearch("")
              onChange({ search: "", year: "", successOnly: false, favoritesOnly: false })
            }}
            aria-label="Clear all filters"
          >
            Clear
          </Button>
        </div>
      </div>
    </section>
  )
}
