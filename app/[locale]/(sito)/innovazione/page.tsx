import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Innovazione } from '@/components/istituzionali';
import { getPaginaInnovazione } from '@/lib/wordpress';
import { pageMetadata } from '@/lib/seo';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/innovazione', key: 'innovazione', wpSlug: 'innovazione' });
}

export default async function InnovazionePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const data = await getPaginaInnovazione(params.locale);
  return <Innovazione data={data} />;
}
