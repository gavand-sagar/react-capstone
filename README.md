# Todo Management Web Application

Production-grade Todo app built with React 19, TypeScript, Vite, and enterprise-style architecture.

## Features

- **Feature-based (DDD) structure** – Code organized by domain (auth, todos, profile, dashboard), not by file type.
- **Centralized API layer** – Single Axios instance in `src/api` with interceptors for auth and error handling.
- **Custom hooks + TanStack Query** – All data and mutations live in hooks; UI components stay presentational.
- **JWT auth** – Login/Register with mock backend (MSW); protected routes and authenticated layout (sidebar + topbar).
- **Multi-step Todo wizard** – Create/Edit with React Hook Form, Zod validation, and step-level validation.
- **Todos table** – Server-side pagination, sorting, filtering, search, loading/empty/error states, optimistic updates.

## Scripts

- `npm run dev` – Start dev server (MSW enabled by default).
- `npm run build` – TypeScript + Vite production build.
- `npm run preview` – Preview production build.
- `npm run lint` – ESLint.

## Environment

- `VITE_API_BASE_URL` – API base URL. Empty = same origin (use with MSW or a proxy).
- `VITE_MSW=false` – Disable MSW in development.

See `.env.example`.

## Architecture

- **UI layer** – Pages and feature components; no direct API calls.
- **Hooks layer** – `useTodos`, `useAuth`, `useCreateTodo`, etc.; call feature services and use TanStack Query.
- **API layer** – `src/api` (client, endpoints, errors); feature services import the client and expose typed functions.

Business logic and server state live in hooks; shared UI lives in `src/components`; API logic only in `src/api`.

## Scaling strategy

- **Frontend** – Route-based code-splitting (lazy routes); TanStack Query for cache and invalidation.
- **Backend** – All requests go through `src/api`; set `VITE_API_BASE_URL` to point to a real API without code changes.
- **Auth** – Stateless JWT; 401 handled in one place (clear token, redirect to login).
- **Lists** – Server-side pagination/sort/filter so the backend can scale reads independently.

## Tech stack

- React 19, TypeScript (strict), Vite 7
- React Router, TanStack Query, Axios
- MUI (Material-UI), MUI X DataGrid
- React Hook Form, Zod, @hookform/resolvers
- MSW (mock backend in dev)
