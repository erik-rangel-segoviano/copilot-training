# Frontend - Vite + React + TypeScript

This frontend project was created to provide a UI for the FastAPI backend in `../backend`.

## Stack

- Vite
- React
- TypeScript
- Native Fetch API
- Redux Toolkit
- React Router DOM

## Requirements

- Node.js 18+
- pnpm 9+

## Configuration

Create a `.env` file in this folder when you want to target a backend URL directly instead of using Vite proxy:

```env
VITE_API_BASE_URL=http://localhost:8000
```

If `VITE_API_BASE_URL` is not defined, the app defaults to `/api` and uses the Vite proxy configured in `vite.config.ts`.

## Install

```bash
pnpm install
```

## Run in development

```bash
pnpm dev
```

By default, Vite serves on `http://localhost:5173`.

## Build

```bash
pnpm build
```

## Preview production build

```bash
pnpm preview
```

## Run with Docker

1. Make sure the backend is running on `http://localhost:8000`.

2. Build and start the frontend container:

```bash
docker compose up --build
```

3. Open the frontend at:

- `http://localhost:4173`

To stop the container:

```bash
docker compose down
```

### Docker notes

- Docker setup runs the production preview server on port `4173`.
- In `docker-compose.yml`, `VITE_API_BASE_URL` is set to `http://host.docker.internal:8000` to reach the backend from inside the container on Windows.
- If your backend runs elsewhere, update `VITE_API_BASE_URL` in `docker-compose.yml`.

## Application flow

1. Open `/` (Welcome page).
2. Click **Connect to backend** to check backend availability (`GET /health`).
3. Enter username and password and click **Login** (`POST /auth/token`).
4. On success, app navigates to `/dashboard` and displays user information.
5. Click **Logout** to clear Redux auth state and return to `/`.

## Backend expected endpoints

- `GET /health`
- `POST /auth/token`

Sample credentials from current backend project:

- Username: `admin`
- Password: `admin123`

## Project structure

```text
frontend/
  src/
    api/client.ts
    pages/WelcomePage.tsx
    pages/DashboardPage.tsx
    store/authSlice.ts
    store/store.ts
    App.tsx
    main.tsx
```
