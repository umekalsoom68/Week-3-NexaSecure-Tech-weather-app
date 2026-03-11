import { ForecastData, ProcessedForecast } from './types'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function owmIcon(id: number): string {
  if (id >= 200 && id < 300) return '⛈'
  if (id >= 300 && id < 400) return '🌦'
  if (id >= 500 && id < 600) return id < 504 ? '🌧' : '🌩'
  if (id >= 600 && id < 700) return '❄️'
  if (id >= 700 && id < 800) return '🌫'
  if (id === 800) return '☀️'
  if (id === 801 || id === 802) return '⛅'
  return '☁️'
}

export function c2f(c: number): number {
  return c * 9 / 5 + 32
}

export function buildForecast(fcData: ForecastData | null): ProcessedForecast[] {
  if (!fcData?.list) return []
  const seen = new Set<string>()
  return fcData.list
    .filter(f => {
      const d = new Date(f.dt * 1000).toDateString()
      if (seen.has(d) || seen.size >= 5) return false
      seen.add(d)
      return true
    })
    .map(f => ({
      day: DAYS[new Date(f.dt * 1000).getDay()],
      icon: owmIcon(f.weather[0].id),
      hi: f.main.temp_max,
      lo: f.main.temp_min,
    }))
}

export function formatTime(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

export function validateCity(val: string): { valid: boolean; message: string } {
  if (!val) return { valid: false, message: '' }
  if (!/^[a-zA-ZÀ-ÿ\s\-,'.]+$/.test(val))
    return { valid: false, message: '✗ City name contains invalid characters' }
  if (val.length < 2)
    return { valid: false, message: '✗ At least 2 characters required' }
  if (val.length > 50)
    return { valid: false, message: '✗ City name too long' }
  return { valid: true, message: '✓ Valid city name' }
}
