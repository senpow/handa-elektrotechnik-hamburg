import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { getBusinessProfile } from '@/lib/data'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Handa Elektrotechnik - Ihr Elektriker in Hamburg',
    template: '%s | Handa Elektrotechnik'
  },
  description: 'Professionelle Elektrodienstleistungen in Hamburg. 24/7 Notdienst, Installationen, Reparaturen, Photovoltaik & Smart Home. Zertifizierter Meisterbetrieb.',
  keywords: [
    'Elektriker Hamburg',
    'Elektroinstallation Hamburg',
    'Notdienst Elektriker Hamburg',
    'Photovoltaik Hamburg',
    'Smart Home Hamburg',
    'E-Mobilität Wallbox',
    'Elektrotechniker Hamburg',
    'Meisterbetrieb Elektrotechnik'
  ],
  authors: [{ name: 'Handa Elektrotechnik' }],
  creator: 'Handa Elektrotechnik',
  publisher: 'Handa Elektrotechnik',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: 'https://handa-elektrotechnik.de',
    title: 'Handa Elektrotechnik - Ihr Elektriker in Hamburg',
    description: 'Professionelle Elektrodienstleistungen in Hamburg. 24/7 Notdienst, Installationen, Reparaturen, Photovoltaik & Smart Home.',
    siteName: 'Handa Elektrotechnik',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Handa Elektrotechnik - Ihr Elektriker in Hamburg',
    description: 'Professionelle Elektrodienstleistungen in Hamburg. 24/7 Notdienst, Installationen, Reparaturen, Photovoltaik & Smart Home.',
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const business = getBusinessProfile()

  return (
    <html lang="de">
      <head>
        <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%230066cc'/%3E%3Cpath d='M50 20 L70 35 L70 65 L50 80 L30 65 L30 35 Z' fill='%23ffcc00' stroke='%23fff' stroke-width='2'/%3E%3C/svg%3E" />
        <meta name="theme-color" content="#0066cc" />
      </head>
      <body className={inter.className}>
        <div id="__next">
          {children}
        </div>

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ElectricalSubContractor",
              "name": business.businessName,
              "description": business.tagline,
              "url": "https://handa-elektrotechnik.de",
              "telephone": business.contact.phone,
              "email": business.contact.email,
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Mönckebergstraße 25",
                "addressLocality": "Hamburg",
                "addressRegion": "HH",
                "postalCode": "20095",
                "addressCountry": "DE"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 53.5500,
                "longitude": 10.0000
              },
              "openingHours": "Mo-Fr 07:00-18:00, Sa 08:00-14:00",
              "priceRange": "€€",
              "paymentAccepted": ["Bar", "Überweisung", "Kreditkarte"],
              "currenciesAccepted": "EUR",
              "sameAs": [
                business.socialMedia?.facebook,
                business.socialMedia?.instagram,
                business.socialMedia?.linkedin
              ].filter(Boolean)
            })
          }}
        />
      </body>
    </html>
  )
}