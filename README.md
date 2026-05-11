# ⚔️🍋 Lemon Arena

**Skill-based card battle DApp built on LemonChain.**

Enter matches · Burn LEMX · Earn rewards · Climb the rankings

> Early-access testnet build — real gameplay loop, testnet balances, mainnet transactions planned next phase.

---

## What It Is

Lemon Arena is a competitive card battle game where players:

- Choose from 8 unique cards with distinct passives and specials
- Fight ranked or free-play matches using a simultaneous move system
- Burn LEMX on every ranked entry (10% burn · 70% prize · 10% season pool · 10% treasury)
- Complete daily challenges with rotating modes (Boss Fight, Sudden Death, Chaos Mode, etc.)
- Climb a live leaderboard and earn seasonal rewards
- Showcase LemonQuest NFT identity — cosmetic only, no pay-to-win

---

## Tech Stack

- **React 18** + **Vite 5**
- Single-file component architecture (`src/App.jsx`)
- CSS-in-JS via injected `<style>` tag (Bebas Neue, Space Mono, Syne fonts)
- No external UI libraries — pure inline styles + React state

---

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens at http://localhost:3000)
npm run dev
```

---

## Build for Production

```bash
npm run build
# Output: /dist folder — ready to upload or deploy
```

Preview the production build locally:

```bash
npm run preview
```

---

## Deploy to Vercel (Recommended)

**Option A — Vercel CLI**
```bash
npm install -g vercel
vercel
```

**Option B — GitHub integration**
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project → select repo
3. Framework: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click Deploy

`vercel.json` is already configured for SPA routing.

---

## Deploy to Netlify

**Option A — Netlify CLI**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

**Option B — GitHub integration**
1. Push to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → New site from Git
3. Build command: `npm run build`
4. Publish directory: `dist`

`netlify.toml` is already configured.

---

## Project Structure

```
lemon-arena/
├── index.html          # Root HTML shell
├── package.json        # Dependencies + scripts
├── vite.config.js      # Vite config
├── vercel.json         # Vercel SPA routing
├── netlify.toml        # Netlify build + routing
├── .gitignore
└── src/
    ├── main.jsx        # React entry point
    └── App.jsx         # Full app (components + data + engine)
```

The entire app lives in `src/App.jsx`. This is intentional for the submission prototype — it keeps everything auditable in one place. For a production split, the natural boundaries are:

- `src/data/` — CARDS, DAILY_MODES, TIERS, LB, ARENA_FEED, etc.
- `src/engine/` — runBattle, resolveSlot, applyDmg, runSuddenDeath
- `src/screens/` — ArenaScreen, DailyFightScreen, BattleScreen, etc.
- `src/components/` — Nav, BattleResultCard, LQFeaturedMini, etc.

---

## Features

| Feature | Status |
|---|---|
| Ranked + Free Play | ✅ Live |
| 8 unique cards | ✅ Live |
| Daily challenge modes (7) | ✅ Live |
| Boss Fight pattern system | ✅ Live |
| Overtime / tiebreak system | ✅ Live |
| LEMX burn/reward/season split | ✅ Testnet preview |
| Leaderboard + King of the Arena | ✅ Live |
| LemonQuest NFT identity | ✅ Cosmetic preview |
| Wallet connection | 🟡 Planned for mainnet |
| Real LEMX transactions | 🟡 Planned for mainnet |
| LQ Holder Tournaments | 🟡 Planned for mainnet |

---

## Notes

- This is a **testnet/demo build** — no real LEMX is transferred
- All balances, burns, and rewards are simulated for the early-access preview
- LemonQuest NFT integration is cosmetic-only — no combat advantages
- Mainnet wallet sync and real transactions are planned for the next phase

---

*Built for Lemon Labs · LemonChain ecosystem*
