# Ebel / Moorbad - Patient Onboarding PWA

Mobile-first, installable onboarding web app for **Dr. Ebel Fachklinik Moorbad Bad Doberan**.
Patients receive a link or QR (via SMS/email) from reception and open a phone-optimized
experience that prepares them for arrival, orientation, and daily life at the clinic.

Built for the HackDay showcase. On-brand via design tokens extracted from
`caspar-react-native`, content-driven via Storyblok (with a static fallback).

## Quick start

```bash
cd frontend
npm install
npm run dev      # http://localhost:8090  (also prints a Network URL for phones)
```

Open the **Network** URL on a phone that is on the same Wi-Fi, or scan the QR shown in
the reception screen (`/admin`). Use the build for the real PWA install experience:

```bash
npm run build
npm run preview  # serves the production build incl. service worker + manifest
```

## What's inside

| Route          | Purpose |
|----------------|---------|
| `/`            | Home (web-first) or app-download teaser (app-first), depending on scenario |
| `/anreise`     | Section 1 - arrival, directions, parking + cost, "Vor der Reha", packing checklist |
| `/wegweiser`   | Section 2 - clinic wiki (Wo / Wer / Was), searchable |
| `/alltag`      | Section 3 - Speiseplan (with menu pre-order stub) + Freizeit/Abendprogramm |
| `/fragebogen`  | Pre-arrival questionnaire / survey |
| `/admin`       | Reception view - generate invite link + QR + prefilled SMS/email |

### Demo controls
A floating control (bottom-right) flips between the two onboarding strategies live and
jumps to the reception screen:

- **Web-First (PWA)** - full onboarding in the browser, soft CTA to the native app.
- **App-First** - short teaser, then download the Ebel app from the Play Store.

## Content model (Storyblok)

- Uses the live public delivery token from `caspar-react-native/app.json`
  (`EXPO_PUBLIC_STORYBLOK_TOKEN`). See `src/content/storyblok.ts`.
- Expected story slug: `moorbad/onboarding`. Until that story exists in the space, the app
  renders the bundled static content in `src/content/mockContent.ts` (seeded from the public
  clinic website + Play Store listing). The home screen shows which source is active.
- The content shape lives in `src/content/types.ts` and is the contract for both CMS and fallback.

## Design tokens

`src/theme.ts` + CSS variables in `src/index.css` are derived from
`caspar-react-native/src/theme/baseColors.ts`, `theme/light/colors.ts`, and `theme/fonts.ts`
(Open Sans, primary `#2750DA`, teal `#21BEBA`). Production-grade Figma tokens live in the
Angular design system (`caspar-frontend/src/app/react/design-system`, style-dictionary) and
can be swapped in later.

## Two scenarios (for the afternoon discussion)

1. **Web-first PWA** - instant link/QR, no install friction; converts to the native Caspar
   app for the therapy plan/schedule. The native app already has the web -> download funnel.
2. **App-first** - onboarding lives inside `caspar-react-native` (Expo). Same Storyblok
   content can feed it; richest experience but install happens before first value.

## Notes / out of scope

- Parking reservation, meal ordering, and survey persistence are stubs.
- Invite token is opaque demo state (`?t=...&name=...&flow=...`), not a real patient session.
- This app does not modify the `caspar-*` repos.
