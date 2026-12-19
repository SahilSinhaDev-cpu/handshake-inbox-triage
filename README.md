# Handshake Inbox — Smart Recruiter Message Triage (Prototype)

A single-page, production-grade interactive prototype of a student-side Handshake feature: **Smart Recruiter Message Triage in the Handshake Inbox**. Built with React + TypeScript + Tailwind CSS (Vite) for instant deployment to Vercel or Netlify.

## What it does & how to run it

**The feature.** Students on Handshake receive messages from dozens of recruiters (interview invites, application updates, networking). Important messages get buried under generic blasts, so students miss opportunities and reply late. This prototype triages the inbox: filter by All/Unread/Interviews/Applications/Networking, search messages, mark read, archive, open a conversation thread, and send a reply with simulated (~300ms) latency and toast confirmations.

**Demo controls.** A collapsible "Demo Controls" drawer lets a reviewer toggle `Default`, `Loading (skeletons)`, `Empty State`, and `Error State (with retry)` to inspect edge-case engineering. All states render realistic transitions.

**Mobile.** Layout adapts to a 375px phone screen with a working mobile nav drawer.

**Required label.** A persistent `Prototype with made-up data` pill appears in the header (and in the drawer). All student, recruiter, university, and message data is 100% invented; no real personal data is used. Real company names appear only for recruiter employers.

**Live link:** `https://vercel.app/your-handshake-inbox-prototype` (placeholder — update after deploying to Vercel/Netlify).

**Run locally**
```
git clone <your-repo>
cd handshake-inbox-triage
npm install
npm run dev
```
Then open `http://localhost:5173`. No sign-in required; loads immediately in an incognito window.

```
npm run build   # production build (tsc -b && vite build)
npx tsc --noEmit -p tsconfig.app.json   # type check
```

## AI tools used & agent rules

**AI tools used.**
- OpenCode (agentic coding session): scaffolding, component implementation, debugging, artifact generation.
- Tailwind CSS + Lucide React (icons) used as primitive building blocks only — no component library that would override Handshake's look.

**Engineering rules followed.**
- Strict TypeScript: `verbatimModuleSyntax`, `noUnusedLocals`, `noUnusedParameters`, type-only imports; `npx tsc --noEmit -p tsconfig.app.json` exits 0.
- No external UI kits that break Handshake's look: all chrome (header, sidebar, cards, chips, buttons) is hand-written Tailwind over a custom Handshake palette (navy `#0F1B33`, lime `#B4E01A`, blue `#0066CC`).
- Manual state verification: every filter, tab, search input, archive, mark-read, and reply action traces through the mock service; demo modes toggled and confirmed visually.
- 100% made-up data: invented student, recruiters, university, messages; zero auth; public/demo-ready.

## One AI output I kept, changed, or threw out—and why

(Template — customize after build.)

- **Kept:** The simulated async service layer (`src/services/inboxService.ts`) with a fixed ~300ms latency. It cleanly separates data fetching from UI and made adding loading/empty/error demo modes trivial.
- **Changed:** The initial `DemoControlsDrawer` wrapped the page content inside a fixed-position container, which crushed the layout to 340px. I changed it to a standalone fixed overlay rendered as a sibling of the page content.
- **Threw out:** An early version of `ConversationPane` that imported `Send`/`MoreHorizontal` from `lucide-react` and rendered a dummy thread array (`[message, {...message}].map(...)`). It produced duplicate bubbles and unused imports; I replaced it with custom SVG icons and a single-message bubble.

## One key code choice & why

**Normalized mock store + simulated async service layer.** Mock data lives in `src/data/messages.ts` (canonical array) and `src/data/schema.ts` (strict TS types). The service layer (`src/services/inboxService.ts`) exposes an async, promise-based API (`listMessages`, `markRead`, `archiveMessage`, `sendReply`) over a working copy of the data, with a fixed `LATENCY_MS` (~300ms) and a `setDemoMode`/`failNext` seam for edge states. Components depend only on the service interface, so swapping in a real REST/GraphQL API later means replacing the service functions — no component or type changes required.

## Assumptions & how I'd measure success

**Data assumptions.**
- Student: Jordan Avery, Computer Science, Riverstone State University, Class of 2026 (invented).
- Recruiters and messages are invented; company names (Stripe, Airbnb, Figma, Shopify, Linear, Notion) are real but used only as recruiter employers.
- One message per thread in mock data; a real backend would return full threads.
- Simulated latency is constant (~300ms); real networks vary.

**How I'd measure success (A/B test metrics).**
1. **Reply rate:** % of triaged recruiter messages that receive a student reply within 24h (treatment vs. control inbox).
2. **Time-to-action:** median seconds from message receipt to student action (reply / archive / mark-read). Lower is better.

Secondary: interview-invite conversion (messages → scheduled interviews) and unread-message count at session end.

## Tech stack
React 18 + TypeScript + Tailwind CSS + Vite + React Router + Lucide React. Deployable to Vercel or Netlify with a single `npm run build`.
