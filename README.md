# 🌤 Atmos Weather App — Next.js

Beautiful real-time weather app built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

---

## 🚀 Setup — Kaise Chalayein (How to Run)

### Step 1 — Node.js Install karo
Download from: https://nodejs.org (LTS version)

### Step 2 — Folder open karo terminal mein
```bash
cd atmos-weather
```

### Step 3 — Dependencies install karo
```bash
npm install
```

### Step 4 — Development server chalao
```bash
npm run dev
```

### Step 5 — Browser mein kholain
```
http://localhost:3000
```

---

## 🌐 Vercel pe Deploy karna (Free)

1. GitHub pe push karo:
```bash
git init
git add .
git commit -m "Initial commit - Atmos Weather App"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/atmos-weather.git
git push -u origin main
```

2. [vercel.com](https://vercel.com) pe jao
3. **"New Project"** click karo
4. GitHub repo select karo
5. **Deploy** — automatic ho jayega! ✅

---

## 📁 Project Structure

```
atmos-weather/
├── app/
│   ├── api/weather/route.ts   ← Server-side API route
│   ├── globals.css            ← Animations & styles
│   ├── layout.tsx             ← Root layout
│   └── page.tsx               ← Main page
├── components/
│   ├── StarBackground.tsx     ← Animated stars & orbs
│   ├── SearchBar.tsx          ← Search + validation
│   └── WeatherCard.tsx        ← Weather display card
├── lib/
│   ├── types.ts               ← TypeScript types
│   └── weather.ts             ← Utility functions
├── .env.local                 ← API key (private)
├── .env.example               ← Template (commit this)
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## ✨ Features

- ✅ Live weather via OpenWeatherMap API
- ✅ 5-day forecast
- ✅ °C / °F toggle
- ✅ Form validation (real-time)
- ✅ Recent searches (localStorage)
- ✅ Animated background with orbs & stars
- ✅ Fully responsive (mobile + desktop)
- ✅ TypeScript throughout
- ✅ Server-side API route (API key secure)

---

## 🔑 API Key

Already configured in `.env.local`.
Key: `16a626b8628ed342039362c14dba4b54`

> ⚠️ `.env.local` is in `.gitignore` — safe hai, GitHub pe nahi jayega.
