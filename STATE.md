# STATE.md - HackDay Synchronization File

> Single source of truth for cross-developer sync. Update whenever endpoints, schemas, or feature status change.
> Last updated: 2026-06-16 by Lead AI Architect
> Active branch: `main` (trunk-based)

---

## Project Status

| Area        | Status      | Notes                                              |
|-------------|-------------|----------------------------------------------------|
| Frontend    | In progress | Patient Onboarding PWA scaffolded in `frontend/`   |
| Backend     | Not started | -                                                  |
| Infra       | Not started | -                                                  |
| Stakeholder | Empty       | Drop requirements in `_Stakeholder_Context/`       |

---

## Active API Endpoints

The onboarding PWA consumes Storyblok directly (no custom backend yet).

| Source     | Method | Path                                         | Description                         |
|------------|--------|----------------------------------------------|-------------------------------------|
| Storyblok  | GET    | `cdn/stories/moorbad/onboarding`             | Clinic onboarding content (optional; static fallback if missing) |

---

## Database Schemas

_No backend database yet._

### Content model (frontend `src/content/types.ts`)
`ClinicContent` = clinic meta + `arrival`, `wiki[]`, `mealPlan[]`, `activities[]`, `survey[]`.
This shape is the contract for both Storyblok and the static fallback.

---

## Feature Tracker

| ID   | Feature                              | Status      | Frontend | Backend | Notes |
|------|--------------------------------------|-------------|----------|---------|-------|
| F001 | Project scaffold                     | Done        | -        | -       | -     |
| F002 | Patient Onboarding PWA (Ebel/Moorbad)| In progress | `frontend/` | -    | Vite+React+TS PWA, Storyblok-driven, 3 sections + survey + admin + scenario toggle |

**Status values:** `Not started` | `In progress` | `Blocked` | `Done` | `Deprecated`

---

## Environment & Ports (Local Dev)

| Service                | Port | URL                     | Notes |
|------------------------|------|-------------------------|-------|
| Onboarding PWA (front) | 8090 | `http://localhost:8090` | `cd frontend && npm run dev` (binds `--host` for phones) |

### Onboarding PWA routes
`/` (home / app-first teaser), `/anreise`, `/wegweiser`, `/alltag`, `/fragebogen`, `/admin`.

### Keys / config
- Storyblok public delivery token reused from `caspar-react-native/app.json` (`EXPO_PUBLIC_STORYBLOK_TOKEN`).

---

## Changelog

| Date       | Author             | Change                                                        |
|------------|--------------------|---------------------------------------------------------------|
| 2026-06-16 | Lead AI Architect  | Created STATE.md                                              |
| 2026-06-16 | Lead AI Architect  | F002: Patient Onboarding PWA scaffolded in `frontend/` (Storyblok content, Caspar design tokens, 3 priority sections, pre-arrival survey, reception/QR admin, web-first vs app-first toggle, installable PWA) |
