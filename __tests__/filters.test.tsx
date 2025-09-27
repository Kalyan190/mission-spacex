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
  {
    id: "2",
    name: "CRS-20",
    date_utc: "2020-03-07T04:50:31.000Z",
    success: false,
    details: null,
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

describe("MissionExplorer filtering", () => {
  it("renders and filters by search and success", async () => {
    mockFetchOnce()
    render(<MissionExplorer />)

    // Initial items load
    await waitFor(() => expect(screen.getByText(/Starlink-1/i)).toBeInTheDocument())
    expect(screen.getByText(/CRS-20/i)).toBeInTheDocument()

    const search = screen.getByLabelText(/search by mission name/i)
    await userEvent.clear(search)
    await userEvent.type(search, "Starlink")

    // Next fetch after debounce
    mockFetchOnce([mockDocs[0]])

    await waitFor(() => expect(screen.queryByText(/CRS-20/i)).not.toBeInTheDocument())
    expect(screen.getByText(/Starlink-1/i)).toBeInTheDocument()

    // Toggle success only
    const successToggle = screen.getByLabelText(/successful/i)
    mockFetchOnce([mockDocs[0]])
    await userEvent.click(successToggle)
    await waitFor(() => expect(screen.getByText(/Starlink-1/i)).toBeInTheDocument())
  })
})
