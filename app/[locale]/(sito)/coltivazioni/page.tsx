import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import Image from 'next/image';
import { PRODUCTS } from '@/lib/data';
import HarvestCalendar from '@/components/HarvestCalendar';
import Footer from '@/components/Footer';
import ProductionsTrack from './ProductionsTrack';
import { getPaginaColtivazioni } from '@/lib/wordpress';
import styles from './page.module.css';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/coltivazioni', key: 'coltivazioni', wpSlug: 'coltivazioni' });
}

export default async function ColtivazioniPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const tx = await getTranslations();
  const it = params.locale === 'it';
  const [t, d] = await Promise.all([
    getTranslations('coltivazioni'),
    getPaginaColtivazioni(),
  ]);

  const titolo = (it ? d.titoloIt : d.titoloEn) || tx('groves.title');
  const sottotitolo = (it ? d.sottotitoloIt : d.sottotitoloEn) || tx('groves.subtitle');
  const introP1 = (it ? d.introP1It : d.introP1En) || tx('groves.intro1');
  const introP2 = (it ? d.introP2It : d.introP2En) || tx('groves.intro2');
  const gridTitolo = (it ? d.gridTitoloIt : d.gridTitoloEn) || tx('groves.gridTitle');
  const calendarioTitolo = (it ? d.calendarioTitoloIt : d.calendarioTitoloEn) || tx('calendar.title');
  const bannerHeading = (it ? d.bannerHeadingIt : d.bannerHeadingEn) || tx('banner.heading');
  const bannerSub = (it ? d.bannerSubIt : d.bannerSubEn) || tx('banner.sub');

  return (
    <main className={styles.main}>

      {/* ── SEZIONE 1: TITOLO ── */}
      <section className={styles.heroTitle}>
        <h1 className={styles.introTitle}>{titolo}</h1>
      </section>

      {/* ── SEZIONE 2: INTRODUZIONE ── */}
      <section className={styles.sezioneIntroduzione}>
        <h2 className={styles.sottotitoloItalic}>{sottotitolo}</h2>
        {introP1 && <p className={styles.paragrafoDescrizione}>{introP1}</p>}
        {introP2 && <p className={styles.paragrafoDescrizione}>{introP2}</p>}
      </section>

      {/* ── SEZIONE 2: GRIGLIA PRODUZIONI ── */}
      <section className={styles.gridSection}>
        <ProductionsTrack title={gridTitolo} moreLabel={t('more')} />
      </section>

      {/* ── SEZIONE 3a: CALENDARIO DI RACCOLTA ── */}
      <section className={styles.calendarSection}>
        <h2 className={styles.calendarTitle}>{calendarioTitolo}</h2>
        <div className={styles.tableWrap}>
          <HarvestCalendar
            rows={PRODUCTS.map((p) => ({ label: tx(`catalog.${p.slug}.name`), harvest: p.harvest }))}
          />
        </div>
      </section>

      {/* ── SEZIONE 3b: BANNER SHOP ── */}
      <section className={styles.banner}>
        <div className={styles.bannerYellow}>
          <div className={styles.bannerImgWrap}>
            <Image
              src="/images/luce-di-terra-promo.png"
              alt={tx('banner.imageAlt')}
              fill
              sizes="100vw"
              style={{ objectFit: 'cover', objectPosition: 'var(--banner-pos, center top)' }}
            />
          </div>
        </div>
        <div className={styles.bannerGreen}>
          <div className={styles.bannerText}>
            <p className={styles.bannerHeading} style={{ whiteSpace: 'pre-line' }}>{bannerHeading}</p>
            <p className={styles.bannerSub} style={{ whiteSpace: 'pre-line' }}>{bannerSub}</p>
          </div>
          <Link href="/shop" className={styles.bannerShopBtn}>Shop</Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
