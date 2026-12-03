# ResumeAI: Free AI Resume Analyzer

Upload a PDF resume and get an instant AI report: an overall score, an ATS compatibility check, a job-match percentage, missing keywords, a section-by-section breakdown and AI rewrites of weak bullet points. Every analysis is saved, so users can track their score over time.

**Live demo:** https://resume-ai-chi-sepia.vercel.app

## Features

- 📄 **PDF upload** with drag & drop; text is extracted on the server
- 🤖 **AI report**: overall score, ATS score, strengths, weaknesses, missing keywords and rewrites
- 🎯 **Job match**: paste a job description to get a match % for that role
- ✉️ **Cover letter generator**: paste a job description, pick a saved resume (or upload one), choose a tone and length, and get a tailored letter. It shows which job requirement each claim answers and which skills you're missing. Edit any paragraph by hand or rewrite it with AI ("shorter", "more confident", or your own instruction), then copy it or download it as .txt or PDF. The AI may only use facts from your resume; missing numbers become `[X%]` placeholders.
- 🔁 **Multi-provider LLM router** with automatic fallback (Groq → Gemini → OpenRouter, or any OpenAI-compatible server such as [FreeLLMAPI](https://github.com/tashfeenahmed/freellmapi))
- ✅ **Validated AI output**: Zod checks the JSON reply, and invalid answers fall through to the next provider
- 🔐 **Auth** with GitHub / Google (Auth.js)
- 📊 **Dashboard** with score history chart (Recharts) and delete support
- 🛡️ **Per-user daily rate limit** to protect free AI quotas

## Tech stack

| Layer | Tech |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, lucide-react icons |
| Database | PostgreSQL (Neon) + Prisma 7 |
| Auth | Auth.js (NextAuth v5), JWT sessions |
| AI | OpenAI SDK pointed at Groq / Gemini / OpenRouter free tiers |
| Hosting | Vercel |

## How it works

```
Browser ──PDF──▶ /api/analyze (Route Handler)
                   1. check login + daily limit
                   2. PDF → text (unpdf)
                   3. lib/ai.ts → try Groq, then Gemini, then OpenRouter
                   4. validate JSON with Zod
                   5. save to Postgres (Prisma)
                 ◀──id── redirect to /result/[id]
```

## Run locally

```bash
npm install
cp .env.example .env      # then fill in the values (all free, see below)
npm run db:push           # create the database tables
npm run dev               # http://localhost:3000
```

### Free accounts you need

1. **Database**: create a project at [neon.tech](https://neon.tech) and copy the connection string into `DATABASE_URL`.
2. **GitHub login**: create an OAuth App at [github.com/settings/developers](https://github.com/settings/developers).
   - Homepage URL: `http://localhost:3000`
   - Callback URL: `http://localhost:3000/api/auth/callback/github`
3. **AI** (at least one): [Groq](https://console.groq.com/keys), [Gemini](https://aistudio.google.com/apikey) or [OpenRouter](https://openrouter.ai/keys).
4. `AUTH_SECRET`: run `npx auth secret` or use any long random string.

## Deploy to Vercel (free)

1. Push this repo to GitHub and import it on [vercel.com](https://vercel.com/new).
2. Add every variable from `.env` in **Project → Settings → Environment Variables** (leave `LLM_BASE_URL` empty, because Vercel can't reach `localhost`).
3. Create a **second** GitHub OAuth App for production with callback `https://YOUR-APP.vercel.app/api/auth/callback/github`, and use its keys on Vercel.
4. Deploy.

## Project structure

```
app/
  page.tsx                 landing page
  login/                   GitHub / Google login
  analyze/                 upload page
  result/[id]/             AI report
  dashboard/               history, chart, delete (server action)
  api/analyze/route.ts     upload → AI → database
  api/auth/[...nextauth]/  Auth.js handlers
lib/
  ai.ts                    multi-provider LLM router with fallback
  analyze.ts               prompt + Zod schema for the report
  pdf.ts                   PDF → text
  db.ts                    Prisma client
components/                navbar, upload form, score ring, chart
prisma/schema.prisma       User + Analysis models
auth.ts                    Auth.js config
```
