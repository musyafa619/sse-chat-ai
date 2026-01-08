# SSE Chat AI

Simple streaming chat demo built with Next.js 15, TypeScript, and Google Gemini. Messages are sent to the `/api/chat` route, which streams responses over Server-Sent Events (SSE) so the UI updates token-by-token.

## Features
- **Streaming replies**: SSE-driven bot responses for a fast, incremental typing feel.
- **Gemini 2.5 Flash Lite** via `@google/genai` with a single `generateContentStream` call.
- **React Markdown rendering** for bot messages.
- **Dark-aware styling** with Tailwind classes and global theme token.

## Tech Stack
- Next.js 15, React 19, TypeScript
- `@google/genai` for LLM calls
- Tailwind CSS 4, `react-markdown`
- pnpm workspaces + Moon for repo tasks

## Getting Started

### Prerequisites
- Node.js 20+
- pnpm

### Installation
```bash
pnpm install
```

### Environment
Copy the example file and fill in your Gemini key:
```bash
cp apps/sse-chat-ai/.env.example apps/sse-chat-ai/.env
```
Required variables:
- `GEMINI_API_KEY`: Google Gemini API key.

### Run Dev Server
From repo root:
```bash
pnpm --filter sse-chat-ai dev
```
The app runs on `http://localhost:3000` by default.

### Production Build
```bash
pnpm --filter sse-chat-ai build
pnpm --filter sse-chat-ai start
```

### Lint & Type Check
```bash
pnpm --filter sse-chat-ai lint
pnpm --filter sse-chat-ai typecheck
```
