import type { Metadata } from 'next';
import Script from 'next/script';
import { Plus_Jakarta_Sans, Manrope } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { SITE_CONFIG } from '@/lib/config/site';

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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kelvyra.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Kelvyra — Websites & AI Lead Systems That Turn Traffic Into Customers',
    template: '%s | Kelvyra',
  },
  description:
    'Kelvyra designs fast, conversion-focused websites and AI-powered lead workflows that capture, qualify, and follow up with the right prospects. Built in Lucknow, working remotely worldwide.',
  keywords: [
    'conversion websites',
    'AI lead systems',
    'lead qualification workflows',
    'Next.js web development',
    'custom web applications',
    'Lucknow software studio',
    'B2B website design',
    'lead scoring system',
  ],
  authors: [{ name: 'Kelvyra', url: siteUrl }],
  creator: 'Kelvyra',
  publisher: 'Kelvyra',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Kelvyra — Websites & AI Lead Systems That Turn Traffic Into Customers',
    description:
      'Kelvyra builds fast, SEO-ready websites connected to lead capture, qualification, scoring and automated follow-up systems.',
    url: siteUrl,
    siteName: 'Kelvyra',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: 'Kelvyra Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kelvyra — Websites & AI Lead Systems That Turn Traffic Into Customers',
    description:
      'Turn your website into a working growth system with custom Next.js engineering and automated lead qualification.',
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
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: SITE_CONFIG.name,
        url: siteUrl,
        logo: `${siteUrl}/logo.png`,
        description: SITE_CONFIG.description,
        email: SITE_CONFIG.contact.email,
        sameAs: [SITE_CONFIG.contact.linkedin],
        foundingDate: SITE_CONFIG.founded,
        address: {
          '@type': 'PostalAddress',
          addressLocality: SITE_CONFIG.headquarters.city,
          addressRegion: SITE_CONFIG.headquarters.state,
          addressCountry: SITE_CONFIG.headquarters.country,
        },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${siteUrl}/#service`,
        name: SITE_CONFIG.name,
        url: siteUrl,
        image: `${siteUrl}/logo.png`,
        priceRange: '$$$',
        telephone: '',
        email: SITE_CONFIG.contact.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: SITE_CONFIG.headquarters.city,
          addressRegion: SITE_CONFIG.headquarters.state,
          addressCountry: SITE_CONFIG.headquarters.country,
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
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-37VFTJWQHX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-37VFTJWQHX');
          `}
        </Script>
      </head>

      <body className="antialiased min-h-screen flex flex-col bg-[#0B0F19] text-[#F8FAFC]">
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
