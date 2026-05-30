# AI Code Reviewer

Paste code → AI gives review comments like a senior dev. Shows time/space complexity, bugs, and refactoring suggestions.

## Features

- **Monaco code editor** with syntax highlighting for 7 languages
- **Streaming AI reviews** powered by Claude (Anthropic API)
- **Structured feedback**: severity-tagged issues, complexity analysis, security concerns, quick wins, and score
- **Review history** saved to localStorage
- **Share links** — encode code + review in URL for easy sharing
- **Language auto-detection** from pasted code
- **Copy buttons** on suggested code fixes

## Setup

```bash
cd ai-code-reviewer
npm install
cp .env.local.example .env.local
# Add your Anthropic API key to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
|----------|-------------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key from [console.anthropic.com](https://console.anthropic.com) |

## Deploy to Vercel

```bash
vercel deploy
```

Add `ANTHROPIC_API_KEY` in Vercel Dashboard → Settings → Environment Variables.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Monaco Editor
- Anthropic Claude API (streaming)

## Project Structure

```
app/
  api/review/route.ts   # Streaming API route
  page.tsx              # Main UI
components/
  CodeEditor.tsx        # Monaco wrapper
  ReviewPanel.tsx       # Streaming output
  LanguageSelector.tsx
  ReviewCard.tsx        # Severity badges + copy button
  ReviewHistory.tsx     # localStorage history panel
lib/
  prompts.ts            # Claude prompt builder
  detectLanguage.ts     # Language heuristics
  storage.ts            # Review history helpers
  share.ts              # URL share encoding
types/
  review.ts             # TypeScript types
```
