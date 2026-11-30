import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { prodotti } from '@/lib/mock/prodotti';
import { luceDiTerraProdotti } from '@/lib/mock/luceDiTerraProdotti';
import ShopHero from '@/components/shop/ShopHero';
import ShopFeatured from '@/components/shop/ShopFeatured';
import ShopProductGrid from '@/components/shop/ShopProductGrid';
import Footer from '@/components/Footer';
import { getPaginaShop } from '@/lib/wordpress';
import { pageMetadata } from '@/lib/seo';
import { localizzaProdotti } from '@/lib/localizzaProdotti';

// Banner "In evidenza" sopra la griglia: false per nasconderlo
const SHOW_FEATURED = true;
const FEATURED_SLUG = 'arance-rosse-igp';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/shop', key: 'shop', wpSlug: 'shop' });
}

export default async function ShopPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const it = params.locale === 'it';
  const d = await getPaginaShop();
  const tutti = await localizzaProdotti([...prodotti, ...luceDiTerraProdotti], params.locale);
  const featured = SHOW_FEATURED ? tutti.find((p) => p.slug === FEATURED_SLUG) : undefined;

  return (
    <main>
      <ShopHero
        heroTitolo={it ? d.heroTitoloIt : d.heroTitoloEn}
        heroSottotitolo={it ? d.heroSottotitoloIt : d.heroSottotitoloEn}
      />
      {featured && <ShopFeatured prodotto={featured} />}
      <ShopProductGrid prodotti={tutti} />
      <Footer />
    </main>
  );
}
