# 🚀 Deployment Process

How to deploy to different environments.

---

## ⛅ Environments

| Name | Branch | URL |
|------|--------|-----|
| Dev  | `develop` | dev.example.com |
| QA   | `qa`      | qa.example.com |
| UAT  | `uat`     | uat.example.com |
| Prod | `main`    | example.com |

---

## 🔄 Deploy Steps

1. Merge feature branch → `develop`
2. QA approves → merge to `qa`
3. Stakeholders approve → merge to `uat`
4. Production release → merge to `main`

---

## ✅ Checklist Before Deploy

- [ ] Lint + build pass
- [ ] Tests green
- [ ] `.env` values validated
- [ ] PR reviewed & approved
- [ ] Changelog updated
