# 👋 Team Onboarding Guide

Welcome to the project! This guide will help you get started quickly, understand the folder structure, and follow team conventions.

---

## 🧱 1. Setup Instructions

### 🔧 Requirements

- Node.js **v18+**
- **npm**
- **VS Code** (recommended)
  - Extensions: Prettier, ESLint

### 🚀 Getting Started

````bash
npm install
npm run dev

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
````

---

## 🔐 3. Environments & Secrets

Environment variables are split per stage:

- `.env.development`
- `.env.qa`
- `.env.uat`
- `.env.production`

> Never commit `.env.*` files.  
> See: [ENVIRONMENTS.md](./ENVIRONMENTS.md)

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
- 📖 **Storybook** for UI review

---

## 🙋 Need Help?

- Review [API_INTEGRATION_GUIDE.md](./API_INTEGRATION_GUIDE.md)
- Ask questions in your team channel
- Use the docs — they’re built for you!

Welcome aboard! 🧭
