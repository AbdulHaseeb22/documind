# DocuMind

An AI-powered document intelligence platform. Upload your PDFs and chat with them using
Retrieval-Augmented Generation (RAG), powered by your choice of LLM.

## Tech Stack

Next.js 15 · Supabase (Auth + pgvector) · Vercel AI SDK · OpenAI / Claude / Gemini · shadcn/ui · Tailwind CSS

## Features

- Upload PDFs — automatically chunked, embedded, and stored in pgvector
- Chat with your documents — AI retrieves relevant context before answering
- Autonomous routing: AI decides whether to search your docs or the web
- Multi-LLM support: swap between OpenAI, Claude, or Gemini
- Secure multi-user: each user's documents are isolated via Supabase RLS
- Persistent chat history stored in Supabase
- Streaming responses with real-time message saving
- Built on Next.js 15 App Router with React Server Components

## Getting Started

1. Clone the repo
2. Copy `.env.local.example` to `.env.local` and fill in your keys
3. Run `supabase start` and apply migrations from `database/setup.sql`
4. `npm install && npm run dev`

## Environment Variables

```env
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=
ANTHROPIC_API_KEY=
GOOGLE_GENERATIVE_AI_API_KEY=
LLAMA_CLOUD_API_KEY=
VOYAGE_API_KEY=
EXA_API_KEY=
```

## License

MIT
