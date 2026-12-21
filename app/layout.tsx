import type { Metadata } from 'next'
import { Special_Gothic, Special_Gothic_Expanded_One } from 'next/font/google'
import '../styles/globals.css'
import { Footer } from '@/components/yba/Footer'
import { Nav } from '@/components/yba/Nav'
import { RouteEffects } from '@/components/site/route-effects'

const gothic = Special_Gothic({ subsets: ['latin'], variable: '--font-gothic', display: 'swap' })
const expanded = Special_Gothic_Expanded_One({ subsets: ['latin'], weight: '400', variable: '--font-gothic-expanded', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://joinyba.org'),
  // Per-route `metadata` exports override the default; the template appends the
  // site name so child routes read e.g. "Institutions, YBA".
  title: {
    default: 'YBA, Youth Blockchain Association',
    template: '%s, YBA',
  },
  description: 'Join YBA, a student-led community for high schoolers learning about blockchain through peer lessons, projects, and events.',
  keywords: 'blockchain, youth, high school, DeFi, cryptocurrency, education, hackathon',
  openGraph: {
    title: 'YBA, Youth Blockchain Association',
    description: 'Blockchain learning and projects for high school students.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'YBA, Youth Blockchain Association',
    description: 'Blockchain learning and projects for high school students.',
    images: ['/twitter-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gothic.variable} ${expanded.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <RouteEffects />
        {/* Nav and footer live here, outside app/template.tsx, so the route
            transition never wraps the sticky bar. */}
        <Nav />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
