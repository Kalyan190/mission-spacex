"use client"

import * as React from "react"
import useSWR from "swr"
import type { Launch } from "./spacex/types"
import { LaunchCard } from "./launch-card"
import { LaunchDetailModal } from "./launch-detail-modal"
import { useFavorites } from "./spacex/favorites-context"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export type LaunchListFilters = {
  search: string
  year: string
  successOnly: boolean
  favoritesOnly: boolean
}

type APIResponse = { docs: Launch[] }

const fetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error("Failed to load launches")
  return res.json()
}

export function LaunchList({ filters }: { filters: LaunchListFilters }) {
  const { favorites } = useFavorites()
  const [selected, setSelected] = React.useState<Launch | null>(null)
  const [open, setOpen] = React.useState(false)

  // Build query string
  const qs = new URLSearchParams()
  if (filters.search) qs.set("search", filters.search)
  if (filters.year) qs.set("year", filters.year)
  if (filters.successOnly) qs.set("success", "true")
  const key = `/api/launches?${qs.toString()}`
  const { data, isLoading, error } = useSWR<APIResponse>(key, fetcher, {
    revalidateOnFocus: false,
    keepPreviousData: true,
  })

  const openDetails = (launch: Launch) => {
    setSelected(launch)
    setOpen(true)
  }

  if (filters.favoritesOnly && favorites.size === 0) {
    // if favorites requested but none exist, short-circuit
    return (
      <div className="py-16 text-center">
        <p className="text-muted-foreground">No favorites yet. Mark missions as favorites to see them here.</p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="rounded-lg border p-4">
            <div className="mb-4 flex items-center justify-between gap-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-6 w-20" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-32" />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <Skeleton className="h-9 w-24" />
              <Skeleton className="h-9 w-28" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <Alert variant="destructive" role="alert">
        <AlertTitle>Failed to load</AlertTitle>
        <AlertDescription>We couldn’t load launches. Please try again.</AlertDescription>
      </Alert>
    )
  }

  const launches = data?.docs ?? []

  const filtered = filters.favoritesOnly ? launches.filter((l) => favorites.has(l.id)) : launches

  if (filtered.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-muted-foreground">
          {filters.favoritesOnly
            ? "No favorite launches match your filters."
            : "No launches found. Adjust filters or search terms."}
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((l) => (
          <LaunchCard key={l.id} launch={l} onOpen={openDetails} />
        ))}
      </div>

      <LaunchDetailModal open={open} launch={selected} onOpenChange={setOpen} />
    </>
  )
}
