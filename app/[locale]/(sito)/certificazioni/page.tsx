import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Certificazioni } from '@/components/istituzionali';
import { getPaginaCertificazioni } from '@/lib/wordpress';
import { pageMetadata } from '@/lib/seo';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/certificazioni', key: 'certificazioni', wpSlug: 'certificazioni' });
}

export default async function CertificazioniPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const data = await getPaginaCertificazioni(params.locale);
  return <Certificazioni data={data} />;
}
