# Handshake Inbox — Smart Recruiter Message Triage (Prototype)
<img width="1684" height="988" alt="Screenshot 2026-12-19 at 21 36 39" src="https://github.com/user-attachments/assets/14d70043-9622-4413-a30e-6cebca3b05c5" />

A student-side Handshake inbox prototype that helps students triage recruiter messages with filters, threaded replies, and production-grade edge states.

## 1. What it does and how to run it

Students can filter messages by category (All, Unread, Interviews, Applications, Networking), search across sender/subject/preview, archive messages, and send threaded replies. A Demo Controls drawer lets reviewers toggle between Default, Loading (skeletons), Empty State, and Error State + Retry. Every action simulates ~300ms latency with toast confirmations. The layout is mobile-responsive with a working hamburger nav drawer at 375px.

Live demo: <VERCEL_URL>

```bash
npm install && npm run dev
```

Then open `http://localhost:5173`. No sign-in required — works immediately in an incognito window.

```bash
npm run build   # production build
npm run preview # preview production build
```

## 2. AI tools used and the rules I gave the agent

**AI tools used:** OpenCode for code generation, file editing, and static review.

**Rules given to the agent:**
- **Strict TypeScript:** No `any`, no `// @ts-ignore`, no casts that hide errors. All props, state, and service boundaries explicitly typed.
- **No external UI kits:** All components hand-built with Tailwind CSS using Handshake's design tokens (navy `#0F1B33`, lime `#B4E01A`, blue `#0066CC`, off-white surfaces, subtle borders).
- **Manual state verification:** Every state transition traced through component logic to ensure no stale or impossible states.
- **100% made-up data:** All student names, recruiter names, universities, messages, and statuses are invented. Real company names appear only as recruiter employers.
- **Zero auth:** The app loads immediately with no authentication, works in incognito.

## 3. One AI output I kept, changed, or threw out — and why

**Threw out:** A nested `ToastProvider` inside `InboxPage.tsx`. `main.tsx` already wraps the app in `ToastProvider`, so the inner provider was redundant and would throw "useToast must be used within a ToastProvider" if the outer provider were ever removed. Caught during static review by checking the provider tree.

**Changed:** An undeclared `threadId` prop passed to `ReplyComposer` in `ConversationPane.tsx`. The prop wasn't in the component's props interface, causing a TypeScript excess-prop error. Removed it — `threadId` is already available through the closure in `handleSendReply`.

**Kept:** The simulated async service layer in `inboxService.ts` (described in section 4).

## 4. One key code choice and why

**Priority-based triage with a simulated async service layer.** Messages carry a `priority` (`interview` | `needs_reply` | `mass` | `fyi`) derived in the mock data, and the list defaults to sorting interview invites and needs-reply messages first. Mock data lives in `src/data/messages.ts` as a canonical read-only export. `inboxService.ts` holds a mutable working copy, enforces a 300ms `delay()` on every call, and exposes a promise-based API (`listMessages`, `markRead`, `archiveMessage`, `sendReply`, `setDemoMode`, `failNext`). Components never touch mock data directly — they go through the service. This means swapping in a real API later requires only replacing the service functions with `fetch` calls to the same endpoint names; the component layer is untouched. Demo modes (`loading`, `empty`, `error`) manipulate the working copy without corrupting the canonical dataset.

## 5. Assumptions and how I would measure success

**Assumptions:**
- Student "Jordan Avery" is a Computer Science major at Riverstone State University, Class of 2026 (all invented).
- Six recruiters from Stripe, Airbnb, Figma, Shopify, Linear, and Notion are active in the inbox (real company names only as employers).
- Message categories: interview, application, general, networking. Priorities: high, normal.
- All names, emails (made-up `.edu` domain), universities, and message content are 100% invented.

**How I would measure success (A/B test metrics):**
1. **Reply rate to interview invites:** % of interview-invite messages receiving a student reply within 48 hours, triage variant vs. unfiltered inbox control.
2. **Time-to-first-reply:** Median seconds from inbox load to student sending a first reply, measuring how quickly triage surfaces urgent messages.

**Secondary signals:** Filter usage rate, archive rate, demo-mode toggle frequency (reviewer engagement with edge states).
