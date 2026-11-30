import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Sostenibilita } from '@/components/istituzionali';
import { getPaginaSostenibilita } from '@/lib/wordpress';
import { pageMetadata } from '@/lib/seo';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/sostenibilita', key: 'sostenibilita', wpSlug: 'sostenibilita' });
}

export default async function SostenibilitaPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const data = await getPaginaSostenibilita(params.locale);
  return <Sostenibilita data={data} />;
}
