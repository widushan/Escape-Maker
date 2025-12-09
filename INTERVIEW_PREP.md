# Escape Maker — Interview Preparation

This document summarizes the Escape Maker application, its architecture, runtime flow, setup, webhook contract, security and production considerations, testing strategies, and common interview questions with concise answers.

---

## Project Overview

- **Name:** Escape Maker
- **Purpose:** Collects user problems and returns AI/workflow-generated personalized advice ("escape routes").
- **Stack:** React + TypeScript + Vite + Tailwind CSS + shadcn-ui. Frontend posts to an n8n webhook (or another backend) which runs workflows and returns a JSON `output` field.
- **Entry points:** `src/main.tsx` → `src/App.tsx` → `src/pages/Index.tsx` → `src/components/ProblemForm.tsx`.

---

## End-to-end Runtime Flow

1. User opens the SPA and sees the landing page.
2. `ProblemForm` collects `category` and `problem` text.
3. On submit, the frontend POSTs JSON to the configured webhook URL:

   Request body:
   ```json
   { "category": "work", "problem": "My manager won't hear me out about a raise." }
   ```

4. Backend (n8n workflow) processes the request (analysis, optional LLM call, formatting) and returns JSON with a primary `output` field.

   Example response:
   ```json
   { "output": "Suggested steps: ...", "metadata": {"source":"llm","confidence":0.88} }
   ```

5. Frontend prefers `data.output` and displays it in a simple, charming result card. Fallbacks: `data.result.output`, `data.response`, `data.message`, `data.excuse`, or stringified JSON.

6. Toasts notify success or failure; UI preserves newlines using `whitespace-pre-wrap`.

---

## Key Files & Responsibilities

- `package.json` — scripts: `dev`, `build`, `preview` and dependencies.
- `src/main.tsx` — mounts the React app.
- `src/App.tsx` — providers (react-query, tooltips) and routes.
- `src/pages/Index.tsx` — composes `Hero`, `ProblemForm`, `FeatureCards`.
- `src/components/ProblemForm.tsx` — form UI and webhook POST logic (core integration point).
- `src/components/ui/*` — shadcn-ui component wrappers.

---

## How to Run Locally (PowerShell)

Install dependencies:
```powershell
npm install
```
Start the development server:
```powershell
npm run dev
```
Build for production:
```powershell
npm run build
```
Preview production build:
```powershell
npm run preview
```

If using Bun:
```powershell
bun install
bun run dev
```

Open the Vite URL printed in terminal (commonly `http://localhost:5173`).

---

## Recommended Configuration

- Use environment variable for webhook URL instead of hard-coding.
  - `.env`
    ```env
    VITE_N8N_WEBHOOK_URL=http://localhost:5678/webhook-test/YOUR_WEBHOOK_ID
    ```
  - In `ProblemForm.tsx` use:
    ```ts
    const webhook = import.meta.env.VITE_N8N_WEBHOOK_URL || "http://localhost:5678/...";
    ```

- Use HTTPS in production and avoid exposing secrets on the client.

---

## Webhook Contract (Expected)

- Request
  - Method: `POST`
  - Headers: `Content-Type: application/json`
  - Body: `{ category: string, problem: string }`

- Response (preferred)
  - 200 OK, JSON with `output` string: `{ output: string, ... }`

- Frontend fallback keys: `result.output`, `response`, `message`, `excuse`. Non-string returned bodies are JSON-stringified.

---

## Error Handling & UX

- Synchronous validation ensures `category` and non-empty `problem` before POST.
- On network or server error, a toast shows an error message and the console logs details.
- Submit button disables while submitting; text changes to `SUBMITTING...`.
- Suggestion: add a spinner and/or streaming partial results if backend supports streaming.

---

## Security Considerations

- Do not embed secrets in frontend code.
- Protect webhook endpoints:
  - Prefer a server-side proxy that adds authentication.
  - If direct webhook, require a token header or HMAC signature verification on the server.
- Use HTTPS; enforce CORS properly.
- Rate-limit backend/LLM calls to prevent abuse.

---

## Testing Strategy

- Unit tests: React Testing Library (component render, validation, state changes).
- Integration: Mock fetch to webhook and assert `output` rendering and toast behavior.
- E2E: Playwright/Cypress flows for submission and result display.
- Type-check: `tsc --noEmit` or `npm run build` as a verification step.

---

## Deployment & Scaling

- Frontend: Deploy static files to Vercel, Netlify, or S3 + CloudFront.
- Backend (n8n/LLM workers): Containerized (Docker/Kubernetes) or managed n8n; ensure persistent storage for workflows.
- Scale LLM requests with worker queues and caching; use async processing if requests are long-running.
- Monitor latency, error rates, and resource usage.

---

## Interview Q&A — Common Questions & Model Answers

- Q: Describe the architecture of this app.
  - A: "React + TypeScript SPA built on Vite that posts form data to an n8n webhook. n8n runs workflows (optionally calling LLMs) and returns an `output` string which the frontend displays. The app uses shadcn-ui/Tailwind for UI and `react-query` for data patterns."

- Q: How does the frontend handle backend responses?
  - A: "Prefers `data.output` and falls back to common keys. Non-string results are JSON-stringified; the frontend shows a minimal, readable result card and uses toasts for status."

- Q: How would you secure the webhook?
  - A: "Use HTTPS, require a signed token/HMAC header, validate origin and request body server-side, and prefer a server-side proxy that hides credentials and enforces rate limiting."

- Q: How would you test `ProblemForm`?
  - A: "Unit test validation and state; mock fetch to return `{output:'...'}` and assert rendering; add e2e test to simulate user flow."

- Q: What tradeoffs exist between client-side and server-side webhook calls?
  - A: "Client-side is simpler but exposes the webhook URL and is harder to secure. Server-side allows secret management, retries, logging, and tighter controls."

- Q: How to improve UX for slow LLMs?
  - A: "Show processing state, optional spinner, optimistic messages, or use an async background job with polling/notifications for final results."

---

## Talking Points to Highlight in Interviews

- Separation of concerns: Thin UI vs workflow engine.
- Developer DX: Vite + TypeScript + Tailwind for fast iteration.
- Extensibility: Backend workflows can be swapped, scaled, and instrumented independently.
- Security-first recommendations and where the current app should avoid hard-coded webhooks.

---

## Next Steps (Optional changes I can make for you)

- Replace hard-coded webhook in `ProblemForm.tsx` with `import.meta.env.VITE_N8N_WEBHOOK_URL`.
- Add a small server-side proxy example to secure webhook calls.
- Add unit tests for `ProblemForm` (React Testing Library + vitest).

---

If you'd like any of the next steps applied, tell me which one and I will update the code and tests accordingly.
