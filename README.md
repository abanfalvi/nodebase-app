# NodeBase

NodeBase is a workflow automation platform built with Next.js. Users visually build automation workflows from trigger and action nodes, run them in the background, and monitor every execution — similar to tools like n8n or Zapier.

## Features

- **Visual workflow editor** — drag-and-drop canvas (React Flow) for composing nodes and connections, with live node status during runs
- **Triggers** — Manual, Google Forms (via webhook), and Stripe (via webhook)
- **Action nodes** — HTTP Request, OpenAI, Anthropic, Gemini, Discord, and Slack
- **Encrypted credentials** — API keys for OpenAI, Anthropic, and Gemini are stored encrypted (Cryptr/AES) and attached to individual nodes
- **Background execution** — workflows run via Inngest with realtime status streaming back to the editor
- **Execution history** — per-execution status (running / success / failed), output, and error details
- **Authentication** — Better Auth with email/password plus GitHub and Google OAuth
- **Subscriptions** — Polar billing with a Pro plan, checkout, and customer portal
- **Error monitoring** — Sentry instrumentation on both server and client

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router, Turbopack), React 19, TypeScript |
| API | tRPC 11 + TanStack Query, Zod validation |
| Database | PostgreSQL with Prisma ORM |
| Auth | Better Auth (email/password, GitHub, Google) |
| Job queue | Inngest (+ Inngest Realtime) |
| Billing | Polar (`@polar-sh/better-auth`) |
| UI | Tailwind CSS v4, shadcn/ui, Radix UI, Jotai |
| Editor | @xyflow/react (React Flow) |
| AI SDKs | Vercel AI SDK with OpenAI, Anthropic, and Google providers |
| Monitoring | Sentry |
| Linting/format | Biome |

## Getting Started

### Prerequisites

- Node.js 20+
- A PostgreSQL database
- [Inngest dev server](https://www.inngest.com/docs/dev-server) for local workflow execution
- [ngrok](https://ngrok.com) (only needed to test Google Forms / Stripe webhooks locally)

### Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file with the following variables:

   ```env
   DATABASE_URL=postgresql://user:password@localhost:5432/nodebase
   ENCRYPTION_KEY=          # secret used to encrypt stored credentials
   NEXT_PUBLIC_APP_URL=http://localhost:3000

   GITHUB_CLIENT_ID=
   GITHUB_CLIENT_SECRET=
   GOOGLE_CLIENT_ID=
   GOOGLE_CLIENT_SECRET=

   POLAR_ACCESS_TOKEN=
   POLAR_SUCCESS_URL=
   ```

3. Apply the database schema:

   ```bash
   npx prisma migrate dev
   ```

4. Start the Inngest dev server (workflow execution and realtime updates):

   ```bash
   npx inngest-cli@latest dev
   ```

5. Start the app:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) — the root redirects to `/workflows`.

To test webhook triggers locally, expose the dev server with the bundled ngrok script (`npm run ngrok:dev`) and point the Google Forms / Stripe webhook URLs at `/api/webhooks/google-form` and `/api/webhooks/stripe`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run Biome checks |
| `npm run format` | Format files with Biome |
| `npm run ngrok:dev` | Expose port 3000 via ngrok |

## Project Structure

```
src/
├── app/                  # Next.js App Router pages and API routes
│   ├── (auth)/           # Login and signup pages
│   ├── (dashboard)/      # Workflows, editor, credentials, executions
│   └── api/              # tRPC, auth, Inngest, and webhook routes
├── components/           # Shared components (React Flow node bases, shadcn/ui)
├── config/               # Node type registry and constants
├── features/
│   ├── auth/             # Auth forms and layout
│   ├── credentials/      # Credential CRUD (encrypted storage)
│   ├── editor/           # Workflow canvas and state (Jotai)
│   ├── executions/       # Node executors, dialogs, and execution views
│   ├── subscriptions/    # Polar subscription state
│   ├── triggers/         # Trigger node implementations
│   └── workflows/        # Workflow CRUD
├── inngest/              # Inngest client, functions, and per-node channels
├── lib/                  # Auth, DB, encryption, Polar clients
└── trpc/                 # tRPC setup and routers
prisma/                   # Schema and migrations
```

Each node type (trigger or action) lives in `src/features/executions/components/<node>/` and `src/inngest/channels/`, implementing its UI dialog, editor node, and server-side executor.
