"use client"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import type { Launch } from "./spacex/types"

function getRocketName(rocket: Launch["rocket"]) {
  return typeof rocket === "object" && rocket && "name" in rocket ? rocket.name : "Unknown"
}

export type LaunchDetailModalProps = {
  open: boolean
  launch: Launch | null
  onOpenChange: (open: boolean) => void
}

export function LaunchDetailModal({ open, launch, onOpenChange }: LaunchDetailModalProps) {
  if (!launch) return null

  const success = launch.success
  const status =
    success === true ? (
      <Badge className="bg-green-600 text-white hover:bg-green-700">Success</Badge>
    ) : success === false ? (
      <Badge className="bg-red-600 text-white hover:bg-red-700">Failure</Badge>
    ) : (
      <Badge variant="secondary">Unknown</Badge>
    )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent aria-describedby="launch-desc">
        <DialogHeader>
          <DialogTitle>{launch.name}</DialogTitle>
          <DialogDescription id="launch-desc">Mission details and links</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          {launch.links?.patch?.large ? (
            <img
              src={launch.links.patch.large || "/placeholder.svg"}
              alt={`${launch.name} mission patch`}
              className="mx-auto h-44 w-44 rounded-md object-contain"
            />
          ) : null}

          <div className="grid gap-2 text-sm">
            <div>
              <span className="font-medium">Rocket:</span> {getRocketName(launch.rocket)}
            </div>
            <div>
              <span className="font-medium">Status:</span> {status}
            </div>
            {launch.details ? (
              <p className="text-pretty leading-relaxed">{launch.details}</p>
            ) : (
              <p className="text-muted-foreground">No details available.</p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {launch.links?.wikipedia ? (
              <Button asChild variant="outline">
                <a href={launch.links.wikipedia} target="_blank" rel="noreferrer noopener">
                  Wikipedia
                </a>
              </Button>
            ) : null}
            {launch.links?.webcast ? (
              <Button asChild variant="outline">
                <a href={launch.links.webcast} target="_blank" rel="noreferrer noopener">
                  Webcast
                </a>
              </Button>
            ) : null}
          </div>
        </div>

        <DialogFooter>
          <Button onClick={() => onOpenChange(false)} variant="secondary" aria-label="Close details">
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
