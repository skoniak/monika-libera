import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import Providers from '@/components/Providers'
import './globals.css'

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '600'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400'],
})

const SITE_URL = 'https://monikalibera.com'

export const metadata: Metadata = {
  title: 'Monika Libera — Fotografia artystyczna',
  description: 'Portfolio fotografii artystycznej Moniki Libery',
  openGraph: {
    title: 'Monika Libera — Fotografia artystyczna',
    description: 'Portfolio fotografii artystycznej Moniki Libery',
    url: SITE_URL,
    siteName: 'Monika Libera',
    locale: 'pl_PL',
    type: 'website',
  },
  alternates: {
    canonical: SITE_URL,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <meta name="theme-color" content="#ffffff" />
        <meta name="author" content="skoniak.com" />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
