"use client"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Launch } from "./spacex/types"
import { useFavorites } from "./spacex/favorites-context"
import { cn } from "@/lib/utils"

function formatDate(iso: string) {
  const d = new Date(iso)
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  })
}

function getRocketName(rocket: Launch["rocket"]) {
  return typeof rocket === "object" && rocket && "name" in rocket ? rocket.name : "Unknown"
}

export type LaunchCardProps = {
  launch: Launch
  onOpen: (launch: Launch) => void
  highlight?: boolean
}

export function LaunchCard({ launch, onOpen, highlight }: LaunchCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites()

  const success = launch.success
  const badge =
    success === true ? (
      <Badge className="bg-green-600 text-white hover:bg-green-700" aria-label="Successful launch">
        Success
      </Badge>
    ) : success === false ? (
      <Badge className="bg-red-600 text-white hover:bg-red-700" aria-label="Failed launch">
        Failure
      </Badge>
    ) : (
      <Badge variant="secondary" aria-label="Launch status unknown">
        Unknown
      </Badge>
    )

  return (
    <Card
      className={cn("h-full transition-shadow hover:shadow-md", highlight && "ring-2 ring-primary")}
      role="article"
      aria-labelledby={`launch-${launch.id}-title`}
    >
      <CardHeader className="flex items-start justify-between gap-2">
        <CardTitle id={`launch-${launch.id}-title`} className="text-pretty text-lg">
          {launch.name}
        </CardTitle>
        {badge}
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p>
          <span className="font-medium">Date:</span> {formatDate(launch.date_utc)}
        </p>
        <p>
          <span className="font-medium">Rocket:</span> {getRocketName(launch.rocket)}
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-between">
        <Button variant="secondary" onClick={() => onOpen(launch)} aria-label={`View details for ${launch.name}`}>
          Details
        </Button>
        <Button
          variant={isFavorite(launch.id) ? "default" : "outline"}
          aria-pressed={isFavorite(launch.id)}
          onClick={() => toggleFavorite(launch.id)}
          aria-label={isFavorite(launch.id) ? "Remove from favorites" : "Add to favorites"}
        >
          {isFavorite(launch.id) ? "★ Favorited" : "☆ Favorite"}
        </Button>
      </CardFooter>
    </Card>
  )
}
