"use client"

import React from "react"

type FavoritesContextType = {
  favorites: Set<string>
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string) => void
  clearFavorites: () => void
}

const FavoritesContext = React.createContext<FavoritesContextType | null>(null)

const LS_KEY = "spacex:favorites:v1"

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = React.useState<Set<string>>(() => {
    if (typeof window === "undefined") return new Set()
    try {
      const raw = window.localStorage.getItem(LS_KEY)
      if (!raw) return new Set()
      const parsed: string[] = JSON.parse(raw)
      return new Set(parsed)
    } catch {
      return new Set()
    }
  })

  React.useEffect(() => {
    try {
      const arr = Array.from(favorites)
      window.localStorage.setItem(LS_KEY, JSON.stringify(arr))
    } catch {
      // ignore write errors
    }
  }, [favorites])

  const isFavorite = React.useCallback((id: string) => favorites.has(id), [favorites])

  const toggleFavorite = React.useCallback((id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const clearFavorites = React.useCallback(() => setFavorites(new Set()), [])

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite, clearFavorites }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = React.useContext(FavoritesContext)
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider")
  return ctx
}
