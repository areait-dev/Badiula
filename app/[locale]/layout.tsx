import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import Navbar from '@/components/Navbar';
import ScrollToTop from '@/components/ScrollToTop';
import SitoInCostruzioneGate from '@/components/SitoInCostruzioneGate';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import CookieConsent from '@/components/CookieConsent';
import StructuredData from '@/components/StructuredData';
import { SITE_URL } from '@/lib/seo';
import '../globals.css';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'meta.default' });
  return {
    metadataBase: new URL(SITE_URL),
    title: t('title'),
    description: t('description'),
    keywords: t.raw('keywords') as string[],
    openGraph: {
      title: t('title'),
      description: t('ogDescription'),
      type: 'website',
    },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

// Namespace usati dai Client Component: aggiungerne qui uno nuovo se serve
const CLIENT_NAMESPACES = [
  'a11y', 'about', 'catalog', 'common', 'construction', 'cookieBanner', 'error', 'footer',
  'hero', 'luce', 'megaMenu', 'nav', 'newsletterUnsubscribe', 'notFound', 'pnrr',
  'productions', 'search', 'shop', 'shopGrid',
];

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;

  if (!routing.locales.includes(locale as 'it' | 'en')) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  // Al browser vanno solo i testi usati dai Client Component, non quelli delle pagine
  const clientMessages = Object.fromEntries(CLIENT_NAMESPACES.map((ns) => [ns, messages[ns]]));

  return (
    <html lang={locale}>
      <head>
        {/* Typekit CSS response serves font-display:auto (verificato via curl),
            non swap — non modificabile lato client. Self-hosting completo non
            praticabile ora: public/font/ ha solo i pesi Bold/Italic di Mr Eaves
            Mod OT, manca il Regular usato da --font-body per quasi tutto il
            testo del sito. Preconnect anticipa la connessione TLS/DNS al CDN
            Adobe prima che il CSS venga richiesto, riducendo il ritardo. */}
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://p.typekit.net" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://use.typekit.net/hjz0oac.css" />
        <StructuredData locale={locale} />
      </head>
      <body>
        <NextIntlClientProvider messages={clientMessages}>
          <Navbar />
          <SitoInCostruzioneGate>
            {children}
          </SitoInCostruzioneGate>
          <ScrollToTop />
          <CookieConsent />
        </NextIntlClientProvider>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
