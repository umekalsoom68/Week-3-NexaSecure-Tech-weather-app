'use client'

import { useState } from 'react'
import { validateCity } from '@/lib/weather'
import { Unit } from '@/lib/types'

interface SearchBarProps {
  unit: Unit
  onUnitChange: (unit: Unit) => void
  onSearch: (city: string) => void
  loading: boolean
}

export default function SearchBar({ unit, onUnitChange, onSearch, loading }: SearchBarProps) {
  const [city, setCity] = useState('')
  const [validation, setValidation] = useState<{ valid: boolean; message: string }>({
    valid: false,
    message: '',
  })

  const handleInput = (value: string) => {
    setCity(value)
    setValidation(validateCity(value.trim()))
  }

  const handleSearch = () => {
    if (validation.valid && city.trim()) {
      onSearch(city.trim())
    }
  }

  const inputBorderColor = city.trim()
    ? validation.valid
      ? 'border-green-500'
      : 'border-rose-500'
    : 'border-white/12'

  return (
    <div className="w-full animate-slide-down delay-100">
      {/* Top row */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs tracking-widest uppercase text-white/50 font-medium">
          Search City
        </span>
        {/* Unit toggle */}
        <div
          className="flex p-1 gap-1 rounded-full border border-white/12"
          style={{ background: 'rgba(255,255,255,0.07)' }}
        >
          {(['metric', 'imperial'] as Unit[]).map(u => (
            <button
              key={u}
              onClick={() => onUnitChange(u)}
              className="px-4 py-1 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer"
              style={
                unit === u
                  ? {
                      background: 'linear-gradient(135deg,#7b2fff,#ec4899)',
                      color: '#fff',
                      boxShadow: '0 2px 14px rgba(123,47,255,0.5)',
                    }
                  : { background: 'transparent', color: 'rgba(248,250,255,0.5)' }
              }
            >
              {u === 'metric' ? '°C' : '°F'}
            </button>
          ))}
        </div>
      </div>

      {/* Search bar */}
      <div className="flex">
        <input
          type="text"
          value={city}
          onChange={e => handleInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          placeholder="Lahore, Karachi, London…"
          className={`flex-1 px-5 py-4 text-white placeholder-white/40 font-outfit text-base outline-none transition-all duration-300 rounded-l-2xl border-r-0 border ${inputBorderColor}`}
          style={{
            background: 'rgba(255,255,255,0.07)',
            backdropFilter: 'blur(16px)',
            fontFamily: 'Outfit, sans-serif',
          }}
        />
        <button
          onClick={handleSearch}
          disabled={!validation.valid || loading}
          className="px-7 py-4 text-white font-semibold text-base rounded-r-2xl transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          style={{
            background: 'linear-gradient(135deg,#7b2fff,#ec4899)',
            boxShadow: '0 4px 22px rgba(123,47,255,0.45)',
            fontFamily: 'Outfit, sans-serif',
          }}
          onMouseEnter={e => {
            if (!e.currentTarget.disabled) {
              e.currentTarget.style.background = 'linear-gradient(135deg,#8b3fff,#f43f5e)'
              e.currentTarget.style.boxShadow = '0 6px 32px rgba(123,47,255,0.65)'
              e.currentTarget.style.transform = 'translateY(-1px)'
            }
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'linear-gradient(135deg,#7b2fff,#ec4899)'
            e.currentTarget.style.boxShadow = '0 4px 22px rgba(123,47,255,0.45)'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
        >
          🔍 Search
        </button>
      </div>

      {/* Validation message */}
      <div className={`mt-2 text-xs font-medium pl-1 min-h-[1.1em] transition-all duration-300 ${
        city.trim()
          ? validation.valid
            ? 'text-green-400'
            : 'text-rose-400'
          : 'text-transparent'
      }`}>
        {city.trim() ? validation.message : '.'}
      </div>
    </div>
  )
}
