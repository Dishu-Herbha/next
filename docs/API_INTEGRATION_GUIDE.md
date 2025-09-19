# 🔌 API Integration Guide (with MSW + Abstraction Layer)

This guide explains how to build, test, and structure robust API integrations using:

- ✅ Central `apiFetch` abstraction
- ✅ Runtime environment configs
- ✅ MSW mocking support
- ✅ Graceful error handling + fallback
- ✅ Revalidation and caching

---

## 📁 Folder Structure

```txt
src/
├── lib/
│   ├── api/
│   │   ├── client.ts      # API fetch abstraction
│   │   ├── posts.ts       # Feature-specific fetchers
│   ├── config.ts   # Public env vars, Secure tokens, cookies, private vars
├── mocks/
│   ├── handlers.ts        # MSW handlers
│   └── server.ts          # MSW setup for Jest
```

---

## ⚙️ API Abstraction (`apiFetch`)

All data fetches should use `apiFetch()`:

```ts
const posts = await apiFetch("/posts", {
  revalidate: 60,
  fallback: [],
  retries: 3,
});
```

It handles:

- Auth headers via cookies
- Retry logic with exponential backoff
- Caching (ISR)
- Fallback data

---

## 💾 Environment Variables

Define required variables in `.env.example`:

```env
NEXT_PUBLIC_API_BASE=https://api.example.com
NEXT_PUBLIC_ENV=development
API_SECRET=...
JWT_SECRET=...
```

Use `config.ts` to access tokens/cookies.

---

## 🔐 Authentication Support

`apiFetch` automatically attaches the token from secure cookies:

```ts
Authorization: Bearer<token>;
```

Set the token on login using cookies.

---

## 🧪 Mocking with MSW (Mock Service Worker)

### ✅ 1. Install

```bash
npm install --save-dev msw @mswjs/interceptors
```

### ✅ 2. Define Handlers

```ts
// src/mocks/handlers.ts
import { http, HttpResponse } from "msw";

export const handlers = [
  http.get("https://mockapi.com/posts", () => {
    return HttpResponse.json({ message: "mocked posts" });
  }),
];
```

### ✅ 3. Configure Server

```ts
// src/mocks/server.ts
import { setupServer } from "msw/node";
import { handlers } from "./handlers";

export const server = setupServer(...handlers);
```

### ✅ 4. Enable in Jest

```ts
// jest.setup.js
import { server } from "./src/mocks/server";

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

---

## ✅ API Integration Checklist

- [ ] Add new fetcher in `lib/api/xyz.ts`
- [ ] Define MSW mock in `handlers.ts`
- [ ] Add auth token support if needed
- [ ] Include fallback + retries
- [ ] Write test in `xyz.test.ts`
