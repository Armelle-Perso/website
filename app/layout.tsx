import type { Metadata } from 'next'
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import SiteAnalytics from '@/components/SiteAnalytics'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.armelleboussidan.com'),
  title: { default: 'Armelle Boussidan', template: '%s | Armelle Boussidan' },
  description: 'Artist and consultant. Paintings, jewelry, multimedia, translation and facilitation.',
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    siteName: 'Armelle Boussidan',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${cormorant.variable} ${plusJakarta.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t!=='light')document.documentElement.setAttribute('data-theme','dark')}catch(e){document.documentElement.setAttribute('data-theme','dark')}})()`,
          }}
        />
        {/* Structured data: tells search engines this is Armelle Boussidan's official site (29 Nov 2026) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Person',
                  '@id': 'https://www.armelleboussidan.com/#person',
                  name: 'Armelle Boussidan',
                  url: 'https://www.armelleboussidan.com',
                  jobTitle: ['Painter', 'Visual artist', 'Linguist', 'Freelance consultant', 'Facilitator', 'Project manager'],
                  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Université Lumière Lyon 2' },
                  knowsLanguage: ['fr', 'en', 'es'],
                  // Portrait by Paola Guigou (2021, photo 14, same shoot as the About page), for search results (her choice, 30 Nov 2026)
                  image: {
                    '@type': 'ImageObject',
                    url: 'https://www.armelleboussidan.com/images/armelle-boussidan-portrait-paola-guigou.jpg',
                    width: 1200,
                    height: 1800,
                    creditText: 'Paola Guigou',
                    copyrightNotice: '© Paola Guigou',
                  },
                  sameAs: [
                    'https://www.instagram.com/armelle.boussidan/',
                    'https://scholar.google.com/citations?user=4iaCI6cAAAAJ',
                    'https://www.wikidata.org/wiki/Q142342581',
                  ],
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://www.armelleboussidan.com/#website',
                  name: 'Armelle Boussidan',
                  url: 'https://www.armelleboussidan.com',
                  publisher: { '@id': 'https://www.armelleboussidan.com/#person' },
                  inLanguage: ['en', 'fr', 'es'],
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        {children}
        <SiteAnalytics />
      </body>
    </html>
  )
}
