# Umme Haney — Portfolio Website

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide icons, with a secure, CV-grounded AI chatbot.

## Folder structure

```
app/
  api/chat/route.ts      Secure chatbot API (server-side only)
  layout.tsx             SEO metadata, JSON-LD, skip link
  page.tsx               Assembles all sections
  not-found.tsx          Custom 404
  loading.tsx / error.tsx / global-error.tsx
  icon.svg, robots.ts, sitemap.ts
components/
  Navbar.tsx, Footer.tsx, Chatbot.tsx
  sections/              Hero, About, Education, Skills, Research, Projects,
                         Publications, Achievements, Experience, Contact
  ui/                    Reveal, SectionHeading, SocialIcon, StatusBadge
lib/
  content.ts             ALL facts (from the CV). Edit here to update the site AND the chatbot.
  knowledge.ts           Builds the chatbot knowledge base from content.ts
  chat-guard.ts          Validation, rate limit, injection + out-of-scope filter, retrieval
public/
  Umme-Haney-CV.pdf      Downloadable CV
  profile.jpg            Profile photo (from the CV)
scripts/test-chat-guards.ts   Automated chatbot tests
.env.example
```

## Run locally

Requires Node.js 18.18+ (20 or 22 recommended).

```bash
npm install
cp .env.example .env.local     # Windows: copy .env.example .env.local
npm run dev                    # http://localhost:3000
```

Other commands: `npm run build`, `npm start`, `npm run test:chat` (44 chatbot guard tests).

## Updating content

Edit `lib/content.ts` only. The website sections and the chatbot knowledge base both read from it, so they always agree. To replace the CV, overwrite `public/Umme-Haney-CV.pdf` (keep the filename).

## How the chatbot works (and why it is safe)

1. The browser sends the conversation to `/api/chat`. The AI key never reaches the browser.
2. The server validates input (roles, 500-character limit per visitor message, max 8 messages of history), rate-limits per IP (12 requests/minute), and blocks prompt-injection / secret-extraction attempts.
3. An **out-of-scope filter runs before any AI call**: questions that do not match the CV knowledge base (general knowledge, coding, politics, entertainment, ...) get the fixed refusal message and never reach the model.
4. For in-scope questions, only the most relevant CV chunks are sent to the model (retrieval-based grounding) with strict instructions to answer only from them, use the exact "I don't have that information..." fallback otherwise, and never call an Accepted / Under Review / Ongoing item "published".
5. If no API key is set, or the AI provider fails or times out, the chatbot degrades gracefully to a **retrieval-only answer** taken directly from the CV, so it never breaks.

Limitation: the rate limiter is in-memory, so on serverless hosting it is best-effort per instance. For stricter limits add Upstash Redis (`@upstash/ratelimit`) inside `rateLimit()` in `lib/chat-guard.ts`.

### Configure the AI provider (optional but recommended)

Without a key the chatbot still works in retrieval-only mode. To enable natural-language answers pick ONE provider:

**Option A — Google Gemini (free tier available)**
1. Create a key at https://aistudio.google.com/apikey
2. Set `CHAT_PROVIDER=gemini` and `GEMINI_API_KEY=your_key`

**Option B — Anthropic Claude (paid API)**
1. Create a key at https://console.anthropic.com
2. Set `CHAT_PROVIDER=anthropic` and `ANTHROPIC_API_KEY=your_key`

Never put the key in code, in `NEXT_PUBLIC_*` variables, or in GitHub. `.env.local` is git-ignored.

## Deploy to Vercel (public URL)

1. Create a new **empty** repository on GitHub (e.g. `portfolio`).
2. In this project folder (without `node_modules`):
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/ummehaneyhannah/portfolio.git
   git push -u origin main
   ```
3. Go to https://vercel.com, sign in with GitHub, click **Add New → Project**, and import the repository. Framework preset: Next.js (auto-detected). Leave build settings as default.
4. Before clicking Deploy, open **Environment Variables** and add:
   - `CHAT_PROVIDER` = `gemini` (or `anthropic`)
   - `GEMINI_API_KEY` (or `ANTHROPIC_API_KEY`) = your key
   - `NEXT_PUBLIC_SITE_URL` = your final URL (you can set this after the first deploy)
5. Click **Deploy**. After about a minute Vercel shows your public URL (`https://<project>.vercel.app`).
6. Set `NEXT_PUBLIC_SITE_URL` to that URL in **Settings → Environment Variables**, then **Deployments → Redeploy** so SEO tags and the sitemap use the right address.
7. Optional: add a custom domain in **Settings → Domains**.

Every `git push` to `main` redeploys automatically. The site runs on Vercel independently; nothing needs to stay open on your computer.

## Pre-launch checklist

- Open the live URL on a phone and a laptop; click every nav item, social icon, project link and **Download CV**.
- Open the chat bubble, click a suggested question, then ask something unrelated and confirm it politely refuses.
- Confirm in Vercel logs that `/api/chat` responds 200 (add the API key if you only see plain CV-style answers).
