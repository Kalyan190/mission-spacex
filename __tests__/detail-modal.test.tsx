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
    details: "Some details",
    links: {
      wikipedia: "https://en.wikipedia.org/wiki/Starlink",
      webcast: "https://youtube.com/watch?v=test",
      patch: { small: null, large: "https://images2.imgbox.com/ab/12/patch.png" },
    },
    rocket: { id: "r1", name: "Falcon 9" },
  },
]

function mockFetchOnce(docs = mockDocs) {
  global.fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ docs }),
  } as any)
}

describe("Detail modal", () => {
  it("opens and shows mission details", async () => {
    mockFetchOnce()
    render(<MissionExplorer />)

    await waitFor(() => expect(screen.getByText(/Starlink-1/i)).toBeInTheDocument())

    const detailsBtn = screen.getByRole("button", { name: /details/i })
    await userEvent.click(detailsBtn)

    // Dialog content
    await waitFor(() => expect(screen.getByRole("dialog")).toBeInTheDocument())
    expect(screen.getByText(/Some details/i)).toBeInTheDocument()
    expect(screen.getByText(/Falcon 9/i)).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /Wikipedia/i })).toHaveAttribute(
      "href",
      expect.stringContaining("wikipedia"),
    )
  })
})
