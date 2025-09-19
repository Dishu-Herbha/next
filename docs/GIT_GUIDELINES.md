# 🧭 Git Guidelines

This document defines the branch flow, naming conventions, and rules for contributing code safely and consistently.

---

## 🌿 1. Git Branch Flow

```
feature/* → develop → qa → uat → main
```

| Branch    | Purpose                       |
| --------- | ----------------------------- |
| `develop` | Active development base       |
| `qa`      | QA validation and integration |
| `uat`     | Client-facing staging         |
| `main`    | Production release branch     |

> All merges between stages must be done via reviewed **Pull Requests**.

---

## 📛 2. Branch Naming Convention

| Type    | Format                        |
| ------- | ----------------------------- |
| Feature | `feature/123-login-form`      |
| Bugfix  | `bugfix/456-navbar-fix`       |
| Hotfix  | `hotfix/critical-payment-bug` |

✅ Use lowercase, kebab-case, and include ticket IDs if applicable.

---

## 🔒 3. Protected Branches

### ❌ **Do Not Push Directly** to These Branches:

- `main`
- `uat`
- `qa`
- `develop`

All changes must go through a **Pull Request**.

### ✅ Pull Request Rules:

- Must be reviewed by at least **1 team member**
- Must pass all **CI checks** (tests, lint, types)
- Use **"Squash and merge"** only
- Link relevant **issue/ticket**
- Use the standard **PR template**

> 🔐 Branch protections are enforced via GitHub settings.

---

## ✅ 4. Example Workflow

1. Create branch: `feature/123-dashboard-page`
2. Work locally & commit often
3. Push to remote
4. Open PR → base: `develop`
5. Get approval + merge via squash

---

## 🧠 Why This Matters

- Avoids accidental deployments
- Keeps history readable
- Enforces review culture
- Makes debugging and rollback easier

Treat every commit like it will go live. Because it just might. 🚀
