'use client'

import { WeatherData, ForecastData, Unit } from '@/lib/types'
import { owmIcon, c2f, buildForecast, formatTime, formatDate } from '@/lib/weather'

interface WeatherCardProps {
  weather: WeatherData
  forecast: ForecastData | null
  unit: Unit
}

const statIconColors: Record<string, { bg: string; emoji: string; label: string }> = {
  humidity:   { bg: 'rgba(123,47,255,0.22)',  emoji: '💧', label: 'Humidity' },
  wind:       { bg: 'rgba(6,182,212,0.22)',    emoji: '💨', label: 'Wind' },
  visibility: { bg: 'rgba(236,72,153,0.22)',   emoji: '👁', label: 'Visibility' },
  pressure:   { bg: 'rgba(251,191,36,0.22)',   emoji: '🌡', label: 'Pressure' },
  sunrise:    { bg: 'rgba(16,185,129,0.22)',   emoji: '🌅', label: 'Sunrise' },
  sunset:     { bg: 'rgba(244,63,94,0.22)',    emoji: '🌇', label: 'Sunset' },
}

export default function WeatherCard({ weather, forecast, unit }: WeatherCardProps) {
  const isCelsius = unit === 'metric'
  const temp   = isCelsius ? weather.main.temp   : c2f(weather.main.temp)
  const feels  = isCelsius ? weather.main.feels_like : c2f(weather.main.feels_like)
  const wind   = isCelsius
    ? `${(weather.wind.speed * 3.6).toFixed(1)} km/h`
    : `${(weather.wind.speed * 2.237).toFixed(1)} mph`
  const vis    = `${((weather.visibility || 10000) / 1000).toFixed(1)} km`
  const fcItems = buildForecast(forecast)

  const stats = [
    { key: 'humidity',   value: `${weather.main.humidity}%` },
    { key: 'wind',       value: wind },
    { key: 'visibility', value: vis },
    { key: 'pressure',   value: `${weather.main.pressure} hPa` },
    { key: 'sunrise',    value: formatTime(weather.sys.sunrise) },
    { key: 'sunset',     value: formatTime(weather.sys.sunset) },
  ]

  return (
    <div
      className="w-full rounded-3xl overflow-hidden animate-card-rise"
      style={{
        boxShadow: '0 30px 90px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.08), 0 0 80px rgba(123,47,255,0.15)',
      }}
    >
      {/* ===== HERO ===== */}
      <div
        className="relative px-8 pt-8 pb-6 border-b border-white/10"
        style={{
          background: 'linear-gradient(145deg,rgba(123,47,255,.32) 0%,rgba(236,72,153,.22) 55%,rgba(6,182,212,.18) 100%)',
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(11,0,51,0.48)', backdropFilter: 'blur(22px)' }}
        />
        <div className="relative z-10">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="gradient-city font-extrabold leading-tight" style={{ fontSize: 'clamp(2rem,6vw,2.9rem)' }}>
                {weather.name}
              </h2>
              <p className="text-xs tracking-widest uppercase text-white/50 font-medium mt-1">
                {weather.sys.country} · {formatDate()}
              </p>
            </div>
            <span className="text-7xl animate-icon-float leading-none" style={{ filter: 'drop-shadow(0 0 35px rgba(255,255,255,.25))' }}>
              {owmIcon(weather.weather[0].id)}
            </span>
          </div>

          <div className="flex items-end gap-2 mt-4">
            <span className="gradient-temp font-extrabold leading-none" style={{ fontSize: 'clamp(4.5rem,14vw,7rem)' }}>
              {Math.round(temp)}
            </span>
            <span className="text-3xl text-white/50 font-light mb-4">
              {isCelsius ? '°C' : '°F'}
            </span>
            <span className="text-sm text-white/50 mb-5 ml-auto">
              Feels like {Math.round(feels)}°
            </span>
          </div>

          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium italic capitalize mt-2"
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '999px',
              color: '#fde68a',
              backdropFilter: 'blur(6px)',
            }}
          >
            ✨ {weather.weather[0].description}
          </span>
        </div>
      </div>

      {/* ===== STATS ===== */}
      <div style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(20px)' }}>
        <div
          className="grid grid-cols-3"
          style={{ gap: '1px', background: 'rgba(255,255,255,0.12)' }}
        >
          {stats.map(stat => {
            const meta = statIconColors[stat.key]
            return (
              <div
                key={stat.key}
                className="flex flex-col items-center gap-1 py-4 px-3 text-center transition-all duration-300 group"
                style={{ background: 'rgba(11,0,51,0.65)' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background =
                    'linear-gradient(135deg,rgba(123,47,255,.18),rgba(236,72,153,.12))'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(11,0,51,0.65)'
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-lg mb-0.5"
                  style={{ background: meta.bg }}
                >
                  {meta.emoji}
                </div>
                <span className="text-[0.62rem] tracking-widest uppercase text-white/50 font-medium">
                  {meta.label}
                </span>
                <span className="text-base font-bold text-white">{stat.value}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* ===== FORECAST ===== */}
      <div
        className="px-5 py-5 border-t border-white/10"
        style={{ background: 'rgba(11,0,51,0.75)', backdropFilter: 'blur(20px)' }}
      >
        <p className="text-[0.62rem] tracking-widest uppercase text-white/50 font-semibold mb-3">
          📅 5-Day Forecast
        </p>
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {fcItems.map((fc, i) => {
            const hi = isCelsius ? Math.round(fc.hi) : Math.round(c2f(fc.hi))
            const lo = isCelsius ? Math.round(fc.lo) : Math.round(c2f(fc.lo))
            return (
              <div
                key={i}
                className="flex-shrink-0 min-w-[70px] rounded-2xl text-center py-3.5 px-3 transition-all duration-300 cursor-default"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.12)',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.background = 'rgba(123,47,255,0.22)'
                  el.style.borderColor = 'rgba(168,85,247,0.55)'
                  el.style.transform = 'translateY(-5px)'
                  el.style.boxShadow = '0 10px 28px rgba(123,47,255,0.35)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.background = 'rgba(255,255,255,0.05)'
                  el.style.borderColor = 'rgba(255,255,255,0.12)'
                  el.style.transform = 'translateY(0)'
                  el.style.boxShadow = 'none'
                }}
              >
                <p className="text-[0.62rem] uppercase tracking-wide text-white/50 font-semibold">
                  {fc.day}
                </p>
                <p className="text-3xl my-1.5">{fc.icon}</p>
                <p className="text-sm font-bold text-white">{hi}°</p>
                <p className="text-xs text-white/50">{lo}°</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
