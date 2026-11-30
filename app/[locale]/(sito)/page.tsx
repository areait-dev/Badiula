import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { getHomepage } from '@/lib/wordpress';
import Hero from '@/components/Hero';
import HorizontalScroll from '@/components/HorizontalScroll';
import Productions from '@/components/Productions';
import LuceDiTerra from '@/components/LuceDiTerra';
import ShopBanner from '@/components/ShopBanner';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '', key: 'home', wpSlug: 'home' });
}

export default async function Home({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const locale = params.locale as 'it' | 'en';
  const hp = await getHomepage();

  const it = locale === 'it';
  const t = await getTranslations();
  // Campo WordPress nella lingua corrente; se è vuoto, il testo di messages/
  const testo = (campoIt: string | undefined, campoEn: string | undefined, key: string) => (it ? campoIt : campoEn) || t(key);

  return (
    <main>
      <Hero
        titolo={testo(hp.heroTitoloIt, hp.heroTitoloEn, 'hero.title')}
        sottotitolo={testo(hp.heroSottotitoloIt, hp.heroSottotitoloEn, 'hero.subtitle')}
        cta={testo(hp.heroCtaIt, hp.heroCtaEn, 'hero.cta')}
        video={hp.heroVideo}
      />
      <HorizontalScroll
        p1Eyebrow={testo(hp.aboutP1.eyebrowIt, hp.aboutP1.eyebrowEn, 'about.p1.eyebrow')}
        p1Heading={testo(hp.aboutP1.headingIt, hp.aboutP1.headingEn, 'about.p1.heading')}
        p1Body={testo(hp.aboutP1.bodyIt, hp.aboutP1.bodyEn, 'about.p1.body')}
        p1Cta={testo(hp.aboutP1.ctaIt, hp.aboutP1.ctaEn, 'about.p1.cta')}
        p1Image={hp.aboutP1.immagine}
        p2Eyebrow={testo(hp.aboutP2.eyebrowIt, hp.aboutP2.eyebrowEn, 'about.p2.eyebrow')}
        p2Heading={testo(hp.aboutP2.headingIt, hp.aboutP2.headingEn, 'about.p2.heading')}
        p2Body={testo(hp.aboutP2.bodyIt, hp.aboutP2.bodyEn, 'about.p2.body')}
        p2Body2={testo(hp.aboutP2.body2It, hp.aboutP2.body2En, 'about.p2.body2')}
        p3Eyebrow={testo(hp.aboutP3.eyebrowIt, hp.aboutP3.eyebrowEn, 'about.p3.eyebrow')}
        p3Heading={testo(hp.aboutP3.headingIt, hp.aboutP3.headingEn, 'about.p3.heading')}
        p3Body={testo(hp.aboutP3.bodyIt, hp.aboutP3.bodyEn, 'about.p3.body')}
      />
      <Productions
        title={testo(hp.produzioniTitoloIt, hp.produzioniTitoloEn, 'productions.title')}
        subtitle={testo(hp.produzioniSottotitoloIt, hp.produzioniSottotitoloEn, 'productions.subtitle')}
      />
      <Reveal>
        <LuceDiTerra
          title={testo(hp.luceTitoloIt, hp.luceTitoloEn, 'luce.title')}
          subtitle={testo(hp.luceSottotitoloIt, hp.luceSottotitoloEn, 'luce.subtitle')}
          body={testo(hp.luceBodyIt, hp.luceBodyEn, 'luce.body')}
          image={hp.luceImmagine}
        />
        <ShopBanner
          title={testo(hp.shopBannerTitoloIt, hp.shopBannerTitoloEn, 'banner.heading')}
          subtitle={testo(hp.shopBannerSottotitoloIt, hp.shopBannerSottotitoloEn, 'banner.subHome')}
          image={hp.shopBannerImmagine}
        />
      </Reveal>
      <Footer />
    </main>
  );
}
