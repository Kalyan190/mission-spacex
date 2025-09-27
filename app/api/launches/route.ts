import type { NextRequest } from "next/server"

const SPACEX_QUERY_URL = "https://api.spacexdata.com/v4/launches/query"


function buildQuery(params: URLSearchParams) {
  const query: Record<string, unknown> = {}

  const search = params.get("search")
  if (search) {
    
    query["name"] = { $regex: search, $options: "i" }
  }

  const year = params.get("year")
  if (year) {
    // Filter date_utc between Jan 1 and Dec 31 of the year
    const gte = new Date(Number(year), 0, 1).toISOString()
    const lte = new Date(Number(year), 11, 31, 23, 59, 59, 999).toISOString()
    query["date_utc"] = { $gte: gte, $lte: lte }
  }

  const success = params.get("success")
  if (success === "true") {
    query["success"] = true
  }

  const ids = params.get("ids")
  if (ids) {
    const list = ids.split(",").filter(Boolean)
    if (list.length > 0) {
      query["_id"] = { $in: list }
    }
  }

  return query
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const query = buildQuery(searchParams)

  const body = {
    query,
    options: {
      limit: 60, 
      sort: { date_utc: "desc" as const },
      // Only select the fields we use to reduce payload
      select: ["name", "date_utc", "success", "details", "links", "rocket"],
      populate: ["rocket"],
    },
  }

  const res = await fetch(SPACEX_QUERY_URL, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    // Next-lite supports server-side fetch; no need for cache header here
  })

  if (!res.ok) {
    return new Response(JSON.stringify({ error: "Failed to fetch SpaceX data" }), { status: 500 })
  }

  const json = await res.json()
  return new Response(JSON.stringify(json), {
    headers: { "content-type": "application/json" },
  })
}
