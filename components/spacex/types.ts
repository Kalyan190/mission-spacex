// Types for SpaceX Launch v4 responses with populated rocket

export type Rocket = {
  id: string
  name: string
}

export type Links = {
  patch?: { small?: string | null; large?: string | null }
  wikipedia?: string | null
  webcast?: string | null
}

export type Launch = {
  id: string
  name: string // mission name
  date_utc: string
  success: boolean | null
  details?: string | null
  rocket: string | Rocket // populated rocket or id
  links?: Links
}

export type LaunchQueryResponse = {
  docs: Launch[]
  totalDocs: number
  limit: number
  page: number
  totalPages: number
  hasNextPage: boolean
  hasPrevPage: boolean
}
