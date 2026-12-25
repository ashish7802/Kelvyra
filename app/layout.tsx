import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Manrope } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnalyticsLoader from '@/components/AnalyticsLoader';
import { SITE_CONFIG, SITE_URL } from '@/lib/config/site';

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const manrope = Manrope({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const siteUrl = SITE_URL;

export const viewport: Viewport = {
  themeColor: '#0B0F19',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'Kelvyra',
  category: 'Digital Agency',
  referrer: 'origin-when-cross-origin',
  title: {
    default: 'Kelvyra — Web Development & B2B Lead Generation Agency',
    template: '%s | Kelvyra',
  },
  description:
    'Kelvyra builds custom Next.js websites and delivers verified B2B lead research, enrichment and CRM-ready prospect data.',
  keywords: [
    'Kelvyra',
    'web development agency',
    'B2B lead generation agency',
    'B2B data research',
    'verified prospect lists',
    'Next.js web development',
    'custom web applications',
    'B2B data enrichment',
    'ICP lead research',
    'conversion-focused websites',
    'CRM data cleaning',
    'digital agency India',
  ],
  authors: [{ name: 'Kelvyra', url: siteUrl }],
  creator: 'Kelvyra',
  publisher: 'Kelvyra',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: [{ url: '/favicon.ico', type: 'image/x-icon' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Kelvyra — Web Development & B2B Lead Generation Agency',
    description:
      'High-converting websites, custom web applications, and verified B2B lead generation & data research built for predictable revenue growth.',
    url: siteUrl,
    siteName: 'Kelvyra',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: 'Kelvyra — Web Development & B2B Lead Generation Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kelvyra — Web Development & B2B Lead Generation Agency',
    description:
      'Digital agency building high-converting web platforms and delivering verified B2B prospect lists and CRM-ready data.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: SITE_CONFIG.name,
        description: SITE_CONFIG.description,
        publisher: {
          '@id': `${siteUrl}/#organization`,
        },
        inLanguage: 'en-US',
        dateModified: '2026-12-25',
      },
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: SITE_CONFIG.name,
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/logo.png`,
        },
        description: SITE_CONFIG.description,
        email: SITE_CONFIG.contact.email,
        sameAs: [SITE_CONFIG.contact.linkedin],
        foundingDate: SITE_CONFIG.founded,
        founder: {
          '@type': 'Person',
          name: 'Ashish Yadav',
          jobTitle: 'Founder, Kelvyra',
          image: `${siteUrl}/founder-ashish-yadav.jpg`,
          address: {
            '@type': 'PostalAddress',
            addressLocality: SITE_CONFIG.headquarters.city,
            addressRegion: SITE_CONFIG.headquarters.state,
            addressCountry: 'IN',
          },
        },
        knowsAbout: [
          'Web Development',
          'Custom Web Applications',
          'B2B Lead Generation',
          'B2B Data Research & Enrichment',
          'Next.js',
          'React',
          'TypeScript',
          'Conversion Optimization',
          'CRM Data Hygiene',
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: SITE_CONFIG.headquarters.city,
          addressRegion: SITE_CONFIG.headquarters.state,
          addressCountry: 'IN',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: SITE_CONFIG.contact.email,
          url: `${siteUrl}/contact`,
          areaServed: 'India',
          availableLanguage: ['English', 'Hindi'],
        },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${siteUrl}/#service`,
        name: SITE_CONFIG.name,
        url: siteUrl,
        image: `${siteUrl}/logo.png`,
        description: SITE_CONFIG.description,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Kelvyra Core Services',
          itemListElement: [
            'Web Development',
            'Custom Web Applications',
            'B2B Lead Generation',
            'B2B Data Research & Enrichment',
          ].map((serviceName) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: serviceName,
            },
          })),
        },
        areaServed: 'India',
        knowsAbout: [
          'Next.js',
          'React',
          'TypeScript',
          'Conversion Optimization',
          'B2B Prospecting',
          'Lead Enrichment',
          'CRM Data Hygiene',
        ],
        priceRange: '$$$',
        email: SITE_CONFIG.contact.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: SITE_CONFIG.headquarters.city,
          addressRegion: SITE_CONFIG.headquarters.state,
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: '26.8467',
          longitude: '80.9462',
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '18:00',
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${manrope.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="antialiased min-h-screen flex flex-col bg-[#0B0F19] text-[#F8FAFC]">
        <AnalyticsLoader />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[999] focus:bg-[#111827] focus:border focus:border-[#06B6D4] focus:px-4 focus:py-2 focus:rounded-md text-[#06B6D4] font-medium text-sm"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
