# 🚀 Customer Web App

# 👋 Team Onboarding Guide

Welcome to the project! This guide will help you get started quickly, understand the folder structure, and follow team conventions.

---

## 🧱 1. Setup Instructions

### 🔧 Requirements

- Node.js **v18+**
- **npm**
- **VS Code** (recommended)
  - Extensions: Prettier, ESLint

---

### 🚀 Getting Started (Local)

```bash
npm install
npm run dev
```

---

### 🐳 Getting Started (Docker)

**Development (with live reload):**

```bash
docker-compose -f docker-compose.dev.yml up --build
```

**Production (optimized image):**

```bash
docker-compose up --build -d
```

> App will be available at [http://localhost:3000](http://localhost:3000)

---

## 📁 2. Folder Structure

```txt
src/
├── app/                # App Router entrypoints
├── components/         # Shared UI components
├── features/           # Domain features & screens
├── lib/
│   ├── api/            # Centralized API layer
│   └── config.*.ts     # Environment-aware configs
├── mocks/              # MSW handlers & setup
├── styles/             # Tailwind & tokens
├── tests/              # Unit tests (if separated)
e2e/                    # Playwright tests
```

---

## 🔐 3. Environments & Secrets

This project uses a **single `.env` file** for environment configuration.

- Public variables must start with `NEXT_PUBLIC_`
- Server-only variables stay private and are not exposed to the browser

> Never commit your real `.env` — only share `.env.example`  
> Each environment (dev, staging, prod) should maintain its own `.env` file on the server or through deployment automation.

---

## 🌐 4. API Integration

Use the **central fetch wrapper** in `lib/api/client.ts`:

```ts
const users = await apiFetch("/users", {
  fallback: [],
  revalidate: 60,
});
```

- Automatically includes auth, headers, error fallback
- Do **not** use `fetch()` directly in features

---

## 🧪 5. Testing

Run all unit + UI tests:

```bash
npm test
```

### Tools:

- [Jest] — test runner
- [MSW] — mock server
- [React Testing Library] — DOM tests
- [Playwright] — E2E tests (`make e2e`)

> Coverage reports in `/coverage`

---

## ✅ 6. Contribution Checklist

- [ ] Branch from `develop`
- [ ] Follow naming convention (`feature/123-new-ui`)
- [ ] ESLint & Prettier pass (`npm run lint`)
- [ ] Unit test added (if needed)
- [ ] `CHANGELOG.md` updated
- [ ] CI passes (tests + lint)
- [ ] Use PR template and request review

---

## 🛠️ 7. Core Stack

- ⚛️ **Next.js (App Router)**
- 🎨 **Tailwind CSS** (custom tokens)
- 🔌 **API abstraction** with auth
- 🧪 **Jest + MSW + Playwright**

---

## 🙋 Need Help?

See `/docs` for deep dive on guidelines, deployment, and environment setup.

Welcome aboard! 🧭
