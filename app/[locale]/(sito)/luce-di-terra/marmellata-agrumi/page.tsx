import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Marmellata } from '@/components/prodotti';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/luce-di-terra/marmellata-agrumi', key: 'marmalade' });
}

export default function MarmellataAgrumiPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  return <Marmellata />;
}
