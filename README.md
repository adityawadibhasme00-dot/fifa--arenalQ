# ArenalQ — AI Operating System for FIFA World Cup 2026

**ArenalQ** is a production-style full-stack web application that operates a
FIFA World Cup 2026 venue like an operating system: crowd, mobility,
transport, safety, medical, sustainability and fan services in one live
command surface. Every module updates from a realtime simulation layer,
every section carries its own graphs, and the whole interface follows a
strict sharp-edge design system — flat ink black, warm stone and signal
orange, square corners everywhere, hard offset shadows, no soft effects.

**Repository:** https://github.com/adityawadibhasme00-dot/fifa--arenalQ

---

## Live modules (15 sections)

| Route | Module | Highlights |
|---|---|---|
| `/` | Landing | Hero with a realtime 3D stadium scene (Three.js), operational heartbeat, partners, testimonials |
| `/dashboard` | Mission Control | 11 live metric cards, realtime trend graph, AI action feed |
| `/crowd` | Crowd Management | Gate queues, stand load, interactive stadium zone map, zone-load graph |
| `/navigation` | AI Navigation | Seat/food/exit finder console, accessible routing |
| `/parking` | Smart Parking | Occupancy, EV charging, VIP availability, exit-delay forecast |
| `/transport` | Transport Grid | Metro/bus/taxi/walking modes with live waits |
| `/security` | Security Command | Incidents, restricted zones, threat index, escalation actions |
| `/medical` | Medical Response | Nearest team, AED network, request queue, first-aid console |
| `/accessibility` | Accessibility Hub | Audio navigation, translation, high-contrast + language settings |
| `/volunteers` | Volunteer Portal | Tasks, QR check-in, squad leaderboard |
| `/fan-assistant` | Fan Assistant | AI chat (match info, food, seats, lost & found) via `/api/ai` |
| `/sustainability` | Sustainability Intelligence | Carbon, energy, solar, water and waste metrics + actions |
| `/analytics` | Analytics Center | Comparison graphs, CSV export, printable PDF summary |
| `/settings` | Settings | High contrast, notifications, language — applied instantly |
| `/admin` | Admin Panel | Users, volunteers, matches, AI logs governance table |
| `/profile` | Profile | Operator identity, trust score, readiness |

Every section page is generated from one config (`lib/mock-data.ts`) and
renders: an accent-bordered hero header with live summary cards, live metric
cards, a **realtime trend graph**, an AI action feed, an interactive zone map
(crowd/navigation/security/medical), a **zone-load bar graph**
(occupancy + queue pressure per stadium zone), a working operational console
form, a live data table, and the AI chat panel.

## Graphs

Built with Recharts in `components/dashboard/live-chart.tsx`:

- **Realtime trend / comparison graphs** — straight-line segments
  (`type="linear"`), square point markers, square legend/tooltip, solid
  signal-orange primary signal and dashed amber secondary signal.
- **Zone load graph** — square bars (radius `0`): brick red at 85%+ occupancy,
  orange at 60%+, amber below; queue minutes in paper white.
- All graphs carry text summaries for assistive technology.

## API routes

| Route | Method | Description |
|---|---|---|
| `/api/ai` | `POST { message, context }` | Simulated Gemini-style assistant reply (`provider: simulated-vertex-gemini`) — exit/food/medical/security aware |
| `/api/live` | `GET` | Current snapshot of crowd/parking/transport/weather metrics with ISO timestamp |

## Design system

- **Palette:** ink `#0B0B0B`, panel `#141210`, paper `#F2EDE3`, warm stone
  neutrals, signal orange `#FF4D00` (`primary`), amber `#EAAA00`
  (`secondary`), brick `#C1272D` (`danger`) — see `tailwind.config.ts`.
- **Shape:** `border-radius: 0` enforced globally in `app/globals.css`;
  2px accent borders and hard `8px 8px 0` offset shadows instead of glow.
- **Type:** Archivo (uppercase display headings), Inter (body),
  JetBrains Mono (numbers/labels).
- **Background:** solid ink with a square SVG grid. The 3D stadium scene uses
  matching orange/amber lighting on stone — no tinted glass blobs.

## Tech stack

Next.js 15 (App Router) · React 18 · TypeScript · Tailwind CSS 3 ·
Radix UI primitives · Recharts · Three.js + react-three-fiber/drei ·
Framer Motion · Lucide icons · Firebase (optional, see below)

## Run locally

```bash
npm ci            # or: npm install
npm run dev       # http://localhost:3000
```

### Optional Firebase

The app runs fully on its simulation layer. To enable anonymous auth and
Firestore/Realtime persistence, copy `.env.example` to `.env.local` and fill
the `NEXT_PUBLIC_FIREBASE_*` values (`lib/firebase.ts`).

## Test & build

```bash
npm run build     # production build — must pass before every push
npm run start     # serve the production build
```

Deployed on Netlify (`netlify.toml`).

---

Built by **Aditya Rajkumar Wadibhasme** · B.Tech CSE, Pune Vidyarthi Griha
College of Engineering and Technology, Pune.
