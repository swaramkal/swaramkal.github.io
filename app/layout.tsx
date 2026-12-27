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
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: `${profile.name} — BCA undergraduate and aspiring software developer, Visakhapatnam`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: portfolioTitle,
    description: portfolioDescription,
    images: [
      {
        url: '/og-image.png',
        alt: `${profile.name} — BCA undergraduate and aspiring software developer, Visakhapatnam`,
      },
    ],
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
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

// Runs before first paint so the intro can lock scrolling immediately, or step
// aside for repeat visits, deep links and reduced-motion visitors. If React is
// slow to arrive, the fallback releases the page instead of trapping it.
const bootScript = `(function(){var d=document.documentElement;window.__ksScrollStop=null;window.__ksBlockScroll=function(){if(window.__ksScrollStop)return;var stop=function(e){e.preventDefault()},keys={' ':1,PageDown:1,PageUp:1,ArrowDown:1,ArrowUp:1,Home:1,End:1},onKey=function(e){if(keys[e.key]&&!e.ctrlKey&&!e.metaKey&&!e.altKey)e.preventDefault()},onScroll=function(){if(window.scrollY!==0)window.scrollTo(0,0)};window.__ksScrollStop={stop:stop,onKey:onKey,onScroll:onScroll};window.addEventListener('wheel',stop,{passive:false});window.addEventListener('touchmove',stop,{passive:false});window.addEventListener('keydown',onKey);window.addEventListener('scroll',onScroll,{passive:true})};window.__ksUnlockScroll=function(){var s=window.__ksScrollStop;if(!s)return;window.removeEventListener('wheel',s.stop);window.removeEventListener('touchmove',s.stop);window.removeEventListener('keydown',s.onKey);window.removeEventListener('scroll',s.onScroll);window.__ksScrollStop=null};try{d.classList.add('is-initial');var skip=window.matchMedia('(prefers-reduced-motion: reduce)').matches||!!location.hash||sessionStorage.getItem('ks-booted')==='1'||location.pathname!=='/'&&location.pathname!=='/index.html'||!!(navigator.connection&&navigator.connection.saveData);if(skip){d.classList.add('boot-skip');return}d.classList.add('is-booting');if('scrollRestoration' in history)history.scrollRestoration='manual';window.__ksBlockScroll();window.__ksBootFallback=setTimeout(function(){d.classList.remove('is-booting');d.classList.remove('is-initial');d.classList.add('boot-skip');window.__ksUnlockScroll()},7000)}catch(e){d.classList.add('boot-skip')}})()`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sora.variable} ${inter.variable} bg-background`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="antialiased">
        <noscript>
          <style>{`.boot{display:none!important}`}</style>
        </noscript>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {/* GitHub Pages has no /_vercel/insights endpoint, so only mount the
            analytics client where it is actually served. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  )
}
