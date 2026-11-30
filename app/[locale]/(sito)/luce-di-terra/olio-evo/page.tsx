import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { OlioEvo } from '@/components/prodotti';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/luce-di-terra/olio-evo', key: 'oliveOil' });
}

export default function OlioEvoPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  return <OlioEvo />;
}
