# 🎨 DevPilot — Frontend Client

This is the Next.js 16 frontend for **DevPilot**, built with React 19, Tailwind CSS, Shadcn UI, and TanStack React Query.

> For complete project instructions, configuration, and architecture, refer to the [Root README.md](../README.md).

## 🚀 Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## 🛠️ Key Components & Structure

- `app/page.tsx` — DevPilot Home & Landing Page
- `app/login/page.tsx` — GitHub OAuth Login Page
- `app/dashboard/` — Workspace & Repository Dashboard
- `app/chat/[repoId]/` — Codebase RAG Streaming Chat View
- `components/chat/` — Stream Chat composer, citation renderer, and markdown formatting
- `components/providers/` — React Query provider & Authentication guard (`RequiredAuth`)
- `lib/api.ts` — Axios API client & backend service integration
- `lib/stream-chat.ts` — Native `Fetch` SSE (Server-Sent Events) stream parser

## ⚙️ Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```
