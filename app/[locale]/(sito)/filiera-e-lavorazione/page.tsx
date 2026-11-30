import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { FilieraLavorazione } from '@/components/istituzionali';
import { getPaginaFilieraLavorazione } from '@/lib/wordpress';
import { pageMetadata } from '@/lib/seo';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/filiera-e-lavorazione', key: 'filiera', wpSlug: 'filiera-e-lavorazione' });
}

export default async function FilieraLavorazionePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const data = await getPaginaFilieraLavorazione(params.locale);
  return <FilieraLavorazione data={data} />;
}
