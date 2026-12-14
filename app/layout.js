import './styles/tokens.css';
import './styles/base.css';
import './styles/primitives.css';
import './globals.css';
import {
  IBM_Plex_Sans,
  IBM_Plex_Sans_Arabic,
  Newsreader,
  Noto_Naskh_Arabic,
} from 'next/font/google';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';

const initPreferencesScript = `(function(){try{var d=document.documentElement;var l=localStorage.getItem('aq-language');if(l==='ar'||l==='en'){d.lang=l;d.dir=l==='ar'?'rtl':'ltr';}var t=localStorage.getItem('aq-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}d.dataset.theme=t;}catch(e){}})();`;

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
});

const notoNaskhArabic = Noto_Naskh_Arabic({
  subsets: ['arabic', 'latin'],
  variable: '--font-arabic-display',
  display: 'swap',
});

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic-sans',
  display: 'swap',
});

export const metadata = {
  title: 'Abdulqader Al-Shakliah | Software Developer',
  description:
    'Web, mobile, backend, and custom software development services for businesses, startups, and individuals.',
  metadataBase: new URL('https://abdulqader-alshakliah.vercel.app'),
  alternates: {
    canonical: '/',
  },
  authors: [{ name: 'Abdulqader Al-Shakliah' }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Abdulqader Al-Shakliah | Software Developer',
    description:
      'Web, mobile, backend, and custom software development services for businesses, startups, and individuals.',
    url: '/',
    siteName: 'Abdulqader Al-Shakliah',
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['ar_YE'],
    images: [
      {
        url: '/images/cartoon-portrait-en.png',
        width: 410,
        height: 672,
        alt: 'Abdulqader Al-Shakliah — Software Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdulqader Al-Shakliah | Software Developer',
    description:
      'Web, mobile, backend, and custom software development services for businesses, startups, and individuals.',
    images: ['/images/cartoon-portrait-en.png'],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ebece7' },
    { media: '(prefers-color-scheme: dark)', color: '#191a18' },
  ],
};

export default function RootLayout({ children }) {
  const fontClasses = [
    newsreader.variable,
    ibmPlexSans.variable,
    notoNaskhArabic.variable,
    ibmPlexSansArabic.variable,
  ].join(' ');

  return (
    <html lang="en" dir="ltr" className={fontClasses} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initPreferencesScript }} />
      </head>
      <body>
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
