import { NextRequest, NextResponse } from 'next/server'

const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const city = searchParams.get('city')
  const unit = searchParams.get('unit') || 'metric'

  if (!city) {
    return NextResponse.json({ error: 'City is required' }, { status: 400 })
  }

  if (!API_KEY) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 })
  }

  try {
    const [weatherRes, forecastRes] = await Promise.all([
      fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${unit}`
      ),
      fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${unit}&cnt=40`
      ),
    ])

    if (!weatherRes.ok) {
      if (weatherRes.status === 404)
        return NextResponse.json(
          { error: `"${city}" not found. Check spelling and try again.` },
          { status: 404 }
        )
      if (weatherRes.status === 401)
        return NextResponse.json({ error: 'Invalid API key.' }, { status: 401 })
      return NextResponse.json(
        { error: 'Weather service unavailable. Try again later.' },
        { status: 503 }
      )
    }

    const weather = await weatherRes.json()
    const forecast = forecastRes.ok ? await forecastRes.json() : null

    return NextResponse.json({ weather, forecast })
  } catch {
    return NextResponse.json({ error: 'Network error. Try again.' }, { status: 500 })
  }
}
