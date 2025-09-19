# 🤝 Contributing Guide

---

## 📦 Install

```bash
npm install
```

---

## 🧪 Test

Run unit tests:

```bash
npm test
```

Generate coverage:

```bash
npm test -- --coverage
```

---

## 🚀 Run Dev

```bash
npm dev
```

Or use Docker:

```bash
make up
```

---

## ✅ Contribution Checklist

- [ ] Feature/fix branch from `develop`
- [ ] Lint: `npm lint`
- [ ] Format: `npm format`
- [ ] Unit test added/updated
- [ ] `CHANGELOG.md` updated
- [ ] PR description uses template

---

## 📁 Directory Reference

```txt
src/
├── app/            # Routes
├── features/       # Domain logic
├── components/     # Shared UI
├── lib/            # Configs, API, utilities
├── mocks/          # MSW handlers for tests
```

---

## 📚 Helpful Scripts

```bash
make up         # Run dev with Docker
make test       # Run tests
make lint       # Lint project
```
