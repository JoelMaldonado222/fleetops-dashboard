# FleetOps Dashboard

A real-time trucking operations dashboard built with React and TypeScript.
Live demo: https://fleetops-dashboard.vercel.app

## Overview

FleetOps is a single-page application that mirrors the kind of ops tooling
used by AI-powered logistics companies. Built to demonstrate modern frontend
architecture with a focus on data density, interactivity, and clean TypeScript.

## Features

- KPI cards — active loads, drivers on road, on-time rate, delayed loads
- Real-time search — filter by driver name, load ID, origin, or destination
- Status filtering — filter loads by In Transit, Delivered, Delayed, Pending
- Sortable columns — sort by Load ID, Driver, Utilization, or Miles
- Loading skeleton — simulates async API fetch on initial render
- Fully responsive — mobile and desktop layouts
- Live deployment on Vercel

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- Vite
- Lucide React
- Vercel

## Architecture

- `src/types/` — TypeScript interfaces for all data models
- `src/data/` — Mock data layer simulating a fleet management API
- `src/hooks/` — Custom hook managing filtering, sorting, and loading state
- `src/components/` — Presentational components with no business logic

## Author

Joel Maldonado — github.com/JoelMaldonado222
