import { Geist, Space_Grotesk, Caveat } from 'next/font/google';
import './globals.css';
import Script from 'next/script';
import SmoothScroll from '@/components/SmoothScroll';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-caveat',
  display: 'swap',
});

export const metadata = {
  title: 'Madhumithra | Portfolio',
  description: 'Portfolio of Madhumithra M. — Computer Science undergraduate, full-stack developer, and problem solver. View projects, experience, and contact.',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
  },
  openGraph: {
    title: 'Madhumithra | Portfolio',
    description: 'Portfolio of Madhumithra M. — Computer Science undergraduate, full-stack developer, and problem solver.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${spaceGrotesk.variable} ${caveat.variable}`}>
      <head>
        {/* Hide the server-rendered intro before first paint when it should not play */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('loader_seen')||sessionStorage.getItem('skip_loader')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('skip-intro')}catch(e){}`,
          }}
        />
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-JZ8RGLRC2M"
          strategy="beforeInteractive"
        />
        <Script id="google-analytics" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-JZ8RGLRC2M');
          `}
        </Script>
      </head>
      <body>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}