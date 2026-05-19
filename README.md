# Civic — iOS app (Expo)

Gen-Z civic engagement app built from the Claude Design prototype (`Civic.html`).

# TODO 
Firebase setup
User auth
Storing county and zip code data
Grabbing facts and info for local county bills + amendments through a 3rd party?
Grab list of representatives for a county 

## Run

```bash
npm install
npm run ios       # iOS simulator (Mac required) or Expo Go on device
npm run android   # Android emulator / Expo Go
npm run web       # browser preview
```

Use the **Expo Go** app on your iPhone to scan the QR code from `npm start` —
no Mac required for a first run.

## Screens

- **Onboarding** — interactive Georgia county map + ZIP fallback
- **Map** — full-screen tap-to-select county map (all 159 counties)
- **Reps** — your 5 federal + state representatives
- **Feed** — TikTok-style vertical scroll of bills with vote interactions
- **Detail** — AI summary, timeline, amendments, composer
- **Tracked** — civic stats, tracked bills, notifications

## Theme

Tap the `◐` button in the Feed header to cycle themes:
**Civic** (cream + brick) → **Sage** (olive + clay) → **Neon** (black + lime).

## Project layout

```
App.tsx                 # navigation + theme provider + font loading
src/
  theme.ts              # palette tokens (Civic/Sage/Neon)
  data.ts               # counties, reps, bills, amendments
  gaCountyPaths.ts      # 159 county SVG paths (TIGER census data)
  components/
    GeorgiaCountyMap.tsx
    TabBar.tsx
    TopBar.tsx
    icons.tsx
    primitives.tsx      # Serif/Mono/Sans, Chip, Btn, Card, StageDots
  screens/
    OnboardingScreen.tsx
    MapScreen.tsx
    RepsScreen.tsx
    FeedScreen.tsx
    BillDetailScreen.tsx
    TrackedScreen.tsx
```
