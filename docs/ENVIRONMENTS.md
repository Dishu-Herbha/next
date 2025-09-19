# 🌍 Environment Configuration

---

## 📦 Environment Files

Use one of:

- `.env.development`
- `.env.qa`
- `.env.uat`
- `.env.production`

Do not commit `.env` files!

---

## 🔐 Sensitive Variables

Examples:

```env
API_SECRET=...
JWT_SECRET=...
```

Access via `config.client.ts`.

---

## 🌐 Public Variables

Examples:

```env
NEXT_PUBLIC_API_BASE=https://api.example.com
NEXT_PUBLIC_ENV=development
```

Access via `config.ts`.

---

## 🧪 Testing Envs

Use mock MSW handlers for QA/Dev.
