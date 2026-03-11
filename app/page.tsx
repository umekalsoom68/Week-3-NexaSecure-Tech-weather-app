'use client'

import { useState, useEffect, useCallback } from 'react'
import StarBackground from '@/components/StarBackground'
import SearchBar from '@/components/SearchBar'
import WeatherCard from '@/components/WeatherCard'
import { WeatherData, ForecastData, Unit } from '@/lib/types'

export default function Home() {
  const [unit, setUnit] = useState<Unit>('metric')
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [forecast, setForecast] = useState<ForecastData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [recent, setRecent] = useState<string[]>([])

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('atmos_recent') || '[]')
    setRecent(saved)
    // Load default city on first visit
    fetchWeather('Lahore')
  }, [])

  const fetchWeather = useCallback(async (city: string, unitOverride?: Unit) => {
    const activeUnit = unitOverride || unit
    setLoading(true)
    setError('')

    try {
      const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}&unit=${activeUnit}`)
      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Something went wrong.')
        return
      }

      setWeather(data.weather)
      setForecast(data.forecast)
      addToRecent(city)
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [unit])

  const handleUnitChange = (newUnit: Unit) => {
    setUnit(newUnit)
    if (weather) {
      fetchWeather(weather.name, newUnit)
    }
  }

  const addToRecent = (city: string) => {
    const tc = city.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ')
    setRecent(prev => {
      const updated = [tc, ...prev.filter(c => c.toLowerCase() !== tc.toLowerCase())].slice(0, 6)
      localStorage.setItem('atmos_recent', JSON.stringify(updated))
      return updated
    })
  }

  return (
    <main className="relative min-h-screen text-white overflow-x-hidden">
      <StarBackground />

      <div className="relative z-10 flex flex-col items-center px-6 pt-10 pb-20 max-w-2xl mx-auto">

        {/* ===== HEADER ===== */}
        <div className="text-center mb-8 animate-slide-down">
          <div
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full mb-3"
            style={{
              background: 'linear-gradient(135deg,rgba(123,47,255,.22),rgba(236,72,153,.2))',
              border: '1px solid rgba(255,255,255,.16)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <span className="text-2xl">🌤</span>
            <span className="gradient-text text-2xl font-extrabold tracking-widest">ATMOS</span>
          </div>
          <p className="text-xs tracking-[0.28em] uppercase text-white/50 font-normal">
            Real-time Weather Intelligence
          </p>
        </div>

        {/* ===== LIVE BADGE ===== */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide mb-6 animate-slide-down delay-200"
          style={{
            background: 'rgba(16,185,129,0.15)',
            border: '1px solid rgba(16,185,129,0.35)',
            color: '#10b981',
          }}
        >
          <span
            className="w-2 h-2 rounded-full bg-green-500 animate-live-pulse"
            style={{ display: 'inline-block' }}
          />
          Live Data · OpenWeatherMap
        </div>

        {/* ===== SEARCH ===== */}
        <div className="w-full max-w-xl">
          <SearchBar
            unit={unit}
            onUnitChange={handleUnitChange}
            onSearch={fetchWeather}
            loading={loading}
          />
        </div>

        {/* ===== LOADER ===== */}
        {loading && (
          <div className="flex justify-center py-12">
            <div className="flex gap-2.5 items-center">
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className="w-3 h-3 rounded-full"
                  style={{
                    background: 'linear-gradient(135deg,#7b2fff,#ec4899)',
                    animation: `bounceDot 0.8s ${i * 0.15}s ease-in-out infinite alternate`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* ===== ERROR ===== */}
        {error && !loading && (
          <div
            className="w-full max-w-xl mt-4 px-5 py-3.5 rounded-xl text-sm font-medium animate-shake"
            style={{
              background: 'rgba(244,63,94,0.12)',
              border: '1px solid rgba(244,63,94,0.35)',
              color: '#f43f5e',
            }}
          >
            ⚠ {error}
          </div>
        )}

        {/* ===== WEATHER CARD ===== */}
        {weather && !loading && !error && (
          <div className="w-full max-w-xl mt-6">
            <WeatherCard weather={weather} forecast={forecast} unit={unit} />
          </div>
        )}

        {/* ===== RECENT SEARCHES ===== */}
        {recent.length > 0 && (
          <div className="w-full max-w-xl mt-5 animate-slide-down delay-300">
            <p className="text-[0.62rem] tracking-widest uppercase text-white/50 font-semibold mb-2.5">
              Recent Searches
            </p>
            <div className="flex flex-wrap gap-2">
              {recent.map(city => (
                <button
                  key={city}
                  onClick={() => fetchWeather(city)}
                  className="px-4 py-1.5 text-xs font-medium rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    background: 'rgba(123,47,255,0.12)',
                    border: '1px solid rgba(123,47,255,0.3)',
                    color: '#c084fc',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget
                    el.style.background = 'rgba(123,47,255,0.3)'
                    el.style.borderColor = '#a855f7'
                    el.style.color = '#fff'
                    el.style.transform = 'translateY(-2px)'
                    el.style.boxShadow = '0 4px 18px rgba(123,47,255,0.4)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget
                    el.style.background = 'rgba(123,47,255,0.12)'
                    el.style.borderColor = 'rgba(123,47,255,0.3)'
                    el.style.color = '#c084fc'
                    el.style.transform = 'translateY(0)'
                    el.style.boxShadow = 'none'
                  }}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 text-xs text-white/40 tracking-wide">
        Built with <span className="text-purple-400 font-semibold">♥</span> for Week 3 — APIs & UI Enhancement &nbsp;·&nbsp;
        Powered by <span className="text-purple-400 font-semibold">OpenWeatherMap</span>
      </footer>
    </main>
  )
}
