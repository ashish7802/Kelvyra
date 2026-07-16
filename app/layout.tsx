import type { Metadata } from 'next';
import Script from 'next/script';
import { Inter, Space_Grotesk, Fira_Code } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InquiryModal from '@/components/InquiryModal';

const inter = Inter({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const firaCode = Fira_Code({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://relvyra.vercel.app'),
  title: {
    default: 'Kelvyra — Engineering Premium Web Experiences',
    template: '%s | Kelvyra',
  },
  description:
    'We craft high-performance, secure, and scalable digital experiences through clean code and modern technology. Apple-level polish meets Stripe-level simplicity.',
  openGraph: {
    title: 'Kelvyra — Engineering Premium Web Experiences',
    description:
      'We craft high-performance, secure, and scalable digital experiences through clean code and modern technology.',
    url: 'https://kelvyra.com',
    siteName: 'Kelvyra',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kelvyra — Engineering Premium Web Experiences',
    description:
      'We craft high-performance, secure, and scalable digital experiences through clean code and modern technology.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${firaCode.variable}`}
      data-scroll-behavior="smooth"
    >
      <head>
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

      <body className="antialiased">
        <div className="grid-background" aria-hidden="true"></div>

        <div className="glow-blobs" aria-hidden="true">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          <div className="blob blob-3"></div>
        </div>

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[999] focus:bg-[#050505] focus:border focus:border-white/10 focus:px-4 focus:py-2 focus:rounded-md text-[#10b981] font-mono text-sm"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          {children}
        </main>

        <Footer />

        <InquiryModal />
      </body>
    </html>
  );
}
