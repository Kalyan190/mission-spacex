# SpaceX Mission Explorer

A React/Next.js app to browse SpaceX launches with search, filters, favorites, and details.

## Tech Stack

- Next.js (App Router) on Next.js runtime
- React hooks and Context
- SWR for data fetching and caching
- shadcn/ui + Tailwind v4 for UI
- SpaceX API v4 via a server route proxy (`/api/launches`)
- React Testing Library (Jest) for tests

## Features

- Browse launches: mission name, date, rocket, and status
- Debounced search by mission name
- Filter by launch year
- Toggle only successful launches
- Favorites with localStorage persistence and favorites-only view
- Details modal with mission patch, description, rocket, and links
- Loading skeletons, error and empty states
- Responsive and accessible UI

## Running Locally

- In v0, click Preview to run this app, and Publish to deploy.
- To run tests locally after downloading:
  - Install dependencies and run `npm test` (see the test files in `__tests__/`).

## Known Limitations

- Paginates to the latest 60 launches for performance.
- Year options start from 2006 (early SpaceX history) to the current year.
- Server-side query populates rockets to show rocket names.

## Deliverables

- Live deployment: Use the Publish button in v0 to deploy on Vercel.
- Repo: Export via GitHub button in the top right.
