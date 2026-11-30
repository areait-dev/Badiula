import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { getPageSeo } from '@/lib/wordpress';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://agribadiula.it';

const OG_LOCALE: Record<string, string> = { it: 'it_IT', en: 'en_GB' };

/** URL canonico della lingua corrente e hreflang verso le altre. `path` senza prefisso lingua. */
export function localizedAlternates(locale: string, path: string): Metadata['alternates'] {
  const url = (l: string) => `${SITE_URL}/${l}${path}`;
  return {
    canonical: url(locale),
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l, url(l)])),
      'x-default': url(routing.defaultLocale),
    },
  };
}

interface PageMetadataOptions {
  locale: string;
  path: string;
  /** Chiave in messages `meta.<key>` */
  key: string;
  /** Pagina WordPress da cui leggere i dati Yoast (solo italiano) */
  wpSlug?: string;
}

export async function pageMetadata({ locale, path, key, wpSlug }: PageMetadataOptions): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta' });
  // Yoast contiene solo testi italiani: le altre lingue usano messages/
  const seo = wpSlug && locale === routing.defaultLocale ? await getPageSeo(wpSlug) : null;
  const title = seo?.title || t(`${key}.title`);
  const description = seo?.description || t(`${key}.description`);

  return {
    title,
    description,
    alternates: localizedAlternates(locale, path),
    openGraph: {
      title,
      description,
      type: 'website',
      locale: OG_LOCALE[locale],
      url: `${SITE_URL}/${locale}${path}`,
      images: seo?.ogImage ? [seo.ogImage] : [],
    },
  };
}
