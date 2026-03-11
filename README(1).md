# 🌤 Atmos Weather App
### Week 3 — NexaSecure Tech | APIs & UI Enhancement

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css)
![OpenWeatherMap](https://img.shields.io/badge/OpenWeatherMap-API-orange?style=for-the-badge&logo=openweathermap)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel)

**A beautiful real-time weather application built with Next.js 14, TypeScript, and Tailwind CSS.**

[🚀 Live Demo](#) • [📸 Screenshots](#screenshots) • [⚙️ Installation](#installation) • [📁 Project Structure](#project-structure)

</div>

---

## ✨ Features

- 🌍 **Live Weather Data** — Real-time data via OpenWeatherMap API
- 📅 **5-Day Forecast** — Detailed upcoming weather outlook
- 🌡️ **°C / °F Toggle** — Switch between Celsius and Fahrenheit instantly
- ✅ **Form Validation** — Real-time input validation with helpful messages
- 🕐 **Recent Searches** — Saved locally for quick access
- 🎨 **Vibrant Animated UI** — Purple/pink/cyan gradient with floating orbs & stars
- 📱 **Fully Responsive** — Works perfectly on mobile, tablet, and desktop
- 🔒 **Secure API Handling** — API key protected via server-side Next.js route
- ⚡ **TypeScript Throughout** — Type-safe codebase

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 14.2 | React framework with App Router |
| **TypeScript** | 5.x | Type safety |
| **Tailwind CSS** | 3.x | Utility-first styling |
| **OpenWeatherMap API** | v2.5 | Live weather & forecast data |
| **Vercel** | — | Deployment & hosting |

---

## 📸 Screenshots

> *(Add your screenshots here after deployment)*

| Home Page | Weather Card | Mobile View |
|---|---|---|
| ![Home](./public/screenshot-home.png) | ![Card](./public/screenshot-card.png) | ![Mobile](./public/screenshot-mobile.png) |

---

## ⚙️ Installation

### Prerequisites
- **Node.js** v18+ → [Download here](https://nodejs.org)
- **npm** v9+
- OpenWeatherMap API Key → [Get free key](https://openweathermap.org/api)

### Step 1 — Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/Week-3-NexaSecure-Tech-weather-app.git
cd Week-3-NexaSecure-Tech-weather-app
```

### Step 2 — Install Dependencies
```bash
npm install
```

### Step 3 — Configure Environment Variables
```bash
cp .env.example .env.local
```
Open `.env.local` and add your API key:
```env
NEXT_PUBLIC_WEATHER_API_KEY=your_openweathermap_api_key_here
```

### Step 4 — Run Development Server
```bash
npm run dev
```

### Step 5 — Open in Browser
```
http://localhost:3000
```

---

## 📁 Project Structure

```
Week-3-NexaSecure-Tech-weather-app/
│
├── 📂 app/
│   ├── 📂 api/
│   │   └── 📂 weather/
│   │       └── route.ts        # Server-side API route (secure)
│   ├── globals.css             # Global styles & animations
│   ├── layout.tsx              # Root layout with metadata
│   └── page.tsx                # Main home page
│
├── 📂 components/
│   ├── StarBackground.tsx      # Animated stars & gradient orbs
│   ├── SearchBar.tsx           # Search input with form validation
│   └── WeatherCard.tsx         # Weather data display card
│
├── 📂 lib/
│   ├── types.ts                # TypeScript interfaces & types
│   └── weather.ts              # Utility & helper functions
│
├── 📂 public/                  # Static assets
│
├── .env.local                  # 🔒 Private environment variables
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore rules
├── next.config.js              # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
├── package.json                # Dependencies & scripts
└── README.md                   # You are here 📍
```

---

## 🌐 Deployment on Vercel

### Option 1 — Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2 — GitHub Integration (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Add environment variable:
   - Key: `NEXT_PUBLIC_WEATHER_API_KEY`
   - Value: `your_api_key_here`
5. Click **Deploy** ✅

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server at `localhost:3000` |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint checks |

---

## 🔑 API Reference

This app uses the **OpenWeatherMap API v2.5**:

| Endpoint | Usage |
|---|---|
| `/data/2.5/weather` | Current weather by city name |
| `/data/2.5/forecast` | 5-day / 3-hour forecast |

> 📌 All API calls are routed through `app/api/weather/route.ts` (server-side) to keep the API key secure.

---

## 📚 Week 3 Learning Objectives

This project was built as part of **Week 3: APIs & UI Enhancement** at **NexaSecure Tech**:

- [x] ✅ Build a Weather App using API integration
- [x] ✅ Implement Form Validation with real-time feedback
- [x] ✅ Improve UI/UX design and responsiveness
- [x] ✅ Deploy on Vercel with live demo link
- [x] ✅ Update GitHub with clean project structure
- [x] ✅ Migrate from plain HTML to Next.js framework

---

## 👨‍💻 Author

**NexaSecure Tech — Week 3 Trainee**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/YOUR_USERNAME)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/YOUR_PROFILE)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Built with ❤️ for Week 3 — NexaSecure Tech Training Program**

⭐ If you found this useful, please **star the repository!**

</div>
