import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WhatsApp AI Agent - North Bengal Homestays',
  description: 'AI-powered WhatsApp assistant for Pabong Valley, Dhupidara, and Sittong Hillstay',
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
