import React from "react"
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { TAGLINE } from '@/lib/tagline'
import './globals.css'

// Unused on purpose: this loads the fonts, and globals.css uses them by name
const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a0a0a',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.lifeinprogrezz.com'),
  title: {
    default: 'Roberto Quintero',
    template: '%s | Roberto Quintero',
  },
  description: TAGLINE.join(' '),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Roberto Quintero',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: TAGLINE.join(' ') }],
  },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: '/favicon.png',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
