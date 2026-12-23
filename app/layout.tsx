import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Sora } from 'next/font/google'
import { profile } from '@/lib/portfolio-data'
import './globals.css'

const sora = Sora({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-sora',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const portfolioTitle = 'Kintali Swaramkal | BCA Undergraduate & Aspiring Software Developer'
const portfolioDescription =
  'Kintali Swaramkal is a BCA undergraduate and aspiring software developer from Visakhapatnam, building practical projects across web development, databases, networking and emerging technologies.'

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: portfolioTitle,
  description: portfolioDescription,
  applicationName: 'Kintali Swaramkal Portfolio',
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  alternates: { canonical: '/' },
  verification: {
    google: '_9xbEeJM_Q1uBdoT1_Os1pwBY_4RsYX_KSqeZkmsbwY',
  },
  keywords: [
    'Kintali Swaramkal',
    'BCA undergraduate',
    'aspiring software developer',
    'Visakhapatnam',
    'portfolio',
    'web development',
    'computer networking',
    'MySQL',
    'Hire Bridge',
    'Mana Taxi Service',
  ],
  openGraph: {
    type: 'website',
    url: profile.siteUrl,
    locale: 'en_IN',
    siteName: profile.name,
    title: portfolioTitle,
    description: portfolioDescription,
  },
  twitter: {
    card: 'summary',
    title: portfolioTitle,
    description: portfolioDescription,
  },
  icons: {
    icon: '/icon.svg',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
  themeColor: '#070c11',
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: profile.siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: 'Aspiring Software Developer',
  description: portfolioDescription,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Visakhapatnam',
    addressRegion: 'Andhra Pradesh',
    addressCountry: 'IN',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Vaishnavi College',
  },
  knowsAbout: [
    'Software Development',
    'Web Development',
    'Computer Networking',
    'Database Management',
    'Artificial Intelligence',
  ],
  sameAs: [profile.github, profile.linkedin],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} bg-background`}>
      <body className="antialiased">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}.boot{display:none!important}`}</style>
        </noscript>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <Analytics />
      </body>
    </html>
  )
}
