# Thicket Portal Frontend

A Next.js-based management portal for the Thicket platform, designed for managing planting jobs, plants, and planters. It serves as the administrative interface for managers and team leads to track progress, define plant types, and coordinate crews.

## Project Overview

- **Purpose:** Centralized dashboard for managing forestry and planting operations.
- **Key Features:**
  - **Job Management:** Create, edit, and track the status of planting jobs.
  - **Plant Database:** Define plant species and their associated costs (base price, mulch, etc.).
  - **Planter Coordination:** Manage crews, team leads, and planter profiles.
  - **State Management:** Uses Zustand for global state (Jobs, Plants, Planters).
  - **Validation:** Robust form validation using Zod and React Hook Form.

## Tech Stack

- **Framework:** Next.js 15+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (v4)
- **UI Components:** Shadcn/ui (Radix UI, Lucide icons)
- **State Management:** Zustand
- **Form Handling:** React Hook Form
- **Validation:** Zod
- **Backend Integration:** Connects to a REST API (defaulting to `http://localhost:3002`).

## Architecture

- `app/`: Contains the core application logic using Next.js App Router.
  - `(auth)/`: Login and sign-up flows.
  - `managers/`: Dashboard and management interfaces for jobs, plants, and planters.
  - `Schemas/`: Zod validation schemas for forms and API data.
  - `Stores/`: Zustand stores (`useJobsStore`, `usePlantStore`, `usePlanterStore`).
  - `Types/`: Shared TypeScript interfaces and types.
- `components/ui/`: Reusable, atomic UI components (buttons, cards, tables, etc.).
- `lib/`: Utility functions like `cn` for Tailwind class merging.
- `public/`: Static assets including the Thicket logo.

## Development

### Building and Running

- **Install Dependencies:**
  ```bash
  npm install
  ```
- **Development Server:**
  ```bash
  npm run dev
  ```
- **Build for Production:**
  ```bash
  npm run build
  ```
- **Start Production Server:**
  ```bash
  npm run start
  ```
- **Linting:**
  ```bash
  npm run lint
  ```

### Development Conventions

- **Form Validation:** Always use Zod schemas defined in `app/Schemas/schemas.ts` with React Hook Form.
- **State management:** Use the provided Zustand stores in `app/Stores/` for shared state. Avoid local state for data that needs to persist across views.
- **Styling:** Use Tailwind CSS utility classes. For complex components, use the `cn()` utility for merging classes.
- **Types:** Ensure all new data models are added to `app/Types/types.ts` to maintain type safety.
- **Components:** Prefer small, reusable components in `components/ui/` or localized `Components/` folders within route groups.
