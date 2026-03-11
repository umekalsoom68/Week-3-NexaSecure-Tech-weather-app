import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Atmos — Real-time Weather',
  description: 'Beautiful real-time weather app powered by OpenWeatherMap',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
