import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
})

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL ?? 'https://bijolaf.nl'
  ),
  title: {
    default: 'Bij Olaf — Massagepraktijk | Rust, Aandacht en Balans',
    template: '%s | Bij Olaf Massagepraktijk',
  },
  description:
    'Bij Olaf draait massage om rust, aandacht en echte verbinding. Klassieke massage, holistische ontspanningsmassage en sportmassage — bewust gekozen, persoonlijk afgestemd.',
  keywords: [
    'massagepraktijk',
    'massage',
    'klassieke massage',
    'sportmassage',
    'holistische massage',
    'ontspanningsmassage',
    'Bij Olaf',
    'Olaf Duits',
    'rust',
    'ontspanning',
    'herstel',
  ],
  authors: [{ name: 'Olaf Duits' }],
  creator: 'Bij Olaf',
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    url: 'https://bijolaf.nl',
    siteName: 'Bij Olaf',
    title: 'Bij Olaf — Massagepraktijk | Rust, Aandacht en Balans',
    description:
      'Persoonlijke massages met aandacht voor ontspanning, herstel en verbinding. Klassieke massage, holistische ontspanningsmassage en sportmassage.',
    images: [
      {
        url: '/images/logo.png',
        width: 800,
        height: 800,
        alt: 'Bij Olaf Massagepraktijk',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Bij Olaf — Massagepraktijk',
    description: 'Rust, aandacht en balans — afgestemd op jou.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
