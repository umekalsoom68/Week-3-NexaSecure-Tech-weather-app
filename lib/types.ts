export interface WeatherData {
  name: string
  sys: { country: string; sunrise: number; sunset: number }
  main: {
    temp: number
    feels_like: number
    humidity: number
    pressure: number
  }
  wind: { speed: number }
  weather: Array<{ id: number; description: string; icon: string }>
  visibility: number
}

export interface ForecastData {
  list: Array<{
    dt: number
    main: { temp_max: number; temp_min: number }
    weather: Array<{ id: number; description: string }>
  }>
}

export interface ProcessedForecast {
  day: string
  icon: string
  hi: number
  lo: number
}

export type Unit = 'metric' | 'imperial'
