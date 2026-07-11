# Monsoon Mitra — Monsoon Preparedness & Citizen Assistance

A GenAI-powered assistant that generates personalized monsoon preparedness plans, weather-aware guidance,
emergency checklists, travel advisories, safety recommendations, multilingual assistance, and near-real-time
alerts — built for the "Monsoon Preparedness & Citizen Assistance" challenge.

- **Frontend**: Next.js 14 (App Router, TypeScript, Tailwind CSS)
- **Backend**: NestJS (TypeScript)
- **GenAI**: Google Gemini (free tier)
- **Weather data**: OpenWeatherMap (free tier, no card required)

Nothing in this app is hardcoded content: weather is fetched live from OpenWeatherMap, and every plan,
checklist, safety tip, travel advisory, and alert explanation is generated per-request by Gemini from that
live data plus the user's household profile.

## 1. Get your free API keys

1. **Gemini API key** (Google AI Studio, free, no card): https://aistudio.google.com/apikey
2. **OpenWeatherMap API key** (free tier, no card): https://openweathermap.org/api — sign up, then copy your
   default API key. It can take up to ~2 hours to activate after signup.

## 2. Configure environment variables

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
```

Edit `apps/api/.env` and paste in `GEMINI_API_KEY` and `OPENWEATHER_API_KEY`. Leave `apps/web/.env` as-is for
local development (it just points at the local API).

## 3. Install and run

```bash
npm install
npm run dev
```

This starts the NestJS API on http://localhost:4000 and the Next.js app on http://localhost:3000.

## Project structure

```
apps/
  api/   NestJS backend — weather, GenAI, preparedness plans, alerts, chat
  web/   Next.js frontend — onboarding, dashboard, chat widget
```

See `apps/api/src` for backend module boundaries (`weather`, `llm`, `preparedness`, `alerts`, `chat`) and
`apps/web/components` for the dashboard UI.

## Notes on the free-tier weather setup

OpenWeatherMap's official severe-weather "alerts" field requires their One Call API 3.0, which needs a credit
card on file even on the free tier. To keep this project entirely card-free, the backend instead derives risk
levels from live rainfall/wind/forecast trends (`apps/api/src/alerts/alerts.service.ts`) using IMD's rainfall-
intensity thresholds, and asks Gemini to explain that risk in plain language in the user's chosen language.
