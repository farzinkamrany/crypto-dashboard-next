# Crypto Dashboard (Next.js + TypeScript)

A responsive cryptocurrency analytics dashboard built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Zustand**, **Recharts**, and **Axios**. Supports switching seamlessly between live market APIs and local mock datasets via environment configuration.

## Features

- **Market overview table** with sortable/filterable coin rows (`CoinTable`, `CoinRow`)
- **Live search** (`SearchBar`) for quick coin lookup
- **Dynamic coin detail pages** (`/coin/[id]`) with interactive price charts (`LineChart` powered by Recharts)
- **Dark / light theme toggle** (`ThemeToggle`)
- **Offline-friendly mock mode** via `NEXT_PUBLIC_USE_MOCK` using `public/mock/coins.json` and `public/mock/market_chart.json`
- **Global state management** with Zustand (`lib/store.ts`) and typed API layer (`lib/api.ts`)

## Tech Stack

- **Framework:** Next.js 14 (Pages Router), React 18
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 3, PostCSS
- **Charts & Data:** Recharts, Axios
- **State:** Zustand
- **Linting:** ESLint (`eslint-config-next`)

## Project Structure

```text
├── components/
│   ├── CoinRow.tsx
│   ├── CoinTable.tsx
│   ├── Layout.tsx
│   ├── LineChart.tsx
│   ├── SearchBar.tsx
│   └── ThemeToggle.tsx
├── lib/
│   ├── api.ts          # API client with mock/live switching
│   └── store.ts        # Zustand store
├── pages/
│   ├── _app.tsx
│   ├── index.tsx       # Market overview
│   └── coin/[id].tsx   # Coin detail & price chart
├── public/mock/
│   ├── coins.json
│   └── market_chart.json
└── styles/
    └── globals.css
```

## Getting Started

```bash
git clone https://github.com/farzinkamrany/crypto-dashboard-next.git
cd crypto-dashboard-next
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build production bundle |
| `npm start` | Serve production build |
| `npm run lint` | Run ESLint across JS/TS files |
