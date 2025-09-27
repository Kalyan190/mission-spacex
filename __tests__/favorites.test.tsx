import "@testing-library/jest-dom"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import MissionExplorer from "@/components/spacex/mission-explorer"
import { vi } from "vitest"

const mockDocs = [
  {
    id: "1",
    name: "Starlink-1",
    date_utc: "2020-01-07T02:19:00.000Z",
    success: true,
    details: "Test",
    links: { wikipedia: null, webcast: null, patch: { small: null, large: null } },
    rocket: { id: "r1", name: "Falcon 9" },
  },
]

function mockFetchOnce(docs = mockDocs) {
  global.fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ docs }),
  } as any)
}

beforeEach(() => {
  localStorage.clear()
})

describe("Favorites", () => {
  it("marks/unmarks favorites and persists", async () => {
    mockFetchOnce()
    render(<MissionExplorer />)

    await waitFor(() => expect(screen.getByText(/Starlink-1/i)).toBeInTheDocument())

    const favBtn = screen.getByRole("button", { name: /favorite/i })
    await userEvent.click(favBtn)
    expect(favBtn).toHaveAttribute("aria-pressed", "true")

    // Re-render simulating reload
    mockFetchOnce()
    render(<MissionExplorer />)
    await waitFor(() => expect(screen.getByText(/Starlink-1/i)).toBeInTheDocument())
    const favBtn2 = screen.getByRole("button", { name: /remove from favorites/i })
    expect(favBtn2).toHaveAttribute("aria-pressed", "true")
  })
})
