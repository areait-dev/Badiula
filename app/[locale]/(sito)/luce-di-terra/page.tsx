import type { Metadata } from 'next';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import Footer from '@/components/Footer';
import ProductCardBadiula from '@/components/ProductCardBadiula';
import { getPaginaLuceDiTerra } from '@/lib/wordpress';
import styles from './page.module.css';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/luce-di-terra', key: 'luceDiTerra', wpSlug: 'luce-di-terra' });
}

export default async function LuceDiTerraPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = await getTranslations();
  const it = params.locale === 'it';
  const d = await getPaginaLuceDiTerra();

  const titolo = (it ? d.titoloIt : d.titoloEn) || t('lucePage.title');
  const sottotitolo = (it ? d.sottotitoloIt : d.sottotitoloEn) || t('lucePage.subtitle');
  const introP1 = (it ? d.introP1It : d.introP1En) || t('lucePage.intro1');
  const introP2 = (it ? d.introP2It : d.introP2En) || t('lucePage.intro2');
  const lineeTitolo = (it ? d.lineeTitoloIt : d.lineeTitoloEn) || t('lucePage.linesTitle');
  const olioTitolo = (it ? d.olioTitoloIt : d.olioTitoloEn) || t('lucePage.oilTitle');
  const olioDesc = (it ? d.olioDescIt : d.olioDescEn) || t('lucePage.oilText');
  const marmellaTitolo = (it ? d.marmellaTitoloIt : d.marmellaTitoloEn) || t('lucePage.marmaladeTitle');
  const marmellaDesc = (it ? d.marmellaDescIt : d.marmellaDescEn) || t('lucePage.marmaladeText');
  const filieraTitolo = (it ? d.filieraTitoloIt : d.filieraTitoloEn) || t('lucePage.chainTitle');
  const filieraBody = it ? d.filieraBodyIt : d.filieraBodyEn;

  return (
    <main className={styles.main}>

      {/* ── INTRO ── */}
      <section className={styles.intro}>
        <div className={styles.introHero}>
          <h1 className={styles.h1}>{titolo}</h1>
          <h2 className={styles.h2}>{sottotitolo}</h2>
        </div>
        <div className={styles.introBody}>
          {introP1 && <p>{introP1}</p>}
          {introP2 && <p style={{ marginTop: '2em' }}>{introP2}</p>}
        </div>
      </section>

      {/* ── LE DUE LINEE ── */}
      <section className={styles.linee}>
        <div className={styles.lineeContainer}>
          <h3 className={styles.lineeTitle}>{lineeTitolo}</h3>
          <div className={styles.cardGrid}>

            <ProductCardBadiula
              themeColor="bordeaux"
              category={t('lucePage.oilCategory')}
              title={olioTitolo}
              description={olioDesc}
              price={(it ? d.olioPrezzo : d.olioPrezzoEn) || t('lucePage.oilPrice')}
              href="/luce-di-terra/olio-evo"
            />

            <ProductCardBadiula
              themeColor="green"
              category={t('lucePage.marmaladeCategory')}
              title={marmellaTitolo}
              description={marmellaDesc}
              price={(it ? d.marmellaPrezzo : d.marmellaPrezzoEn) || t('lucePage.marmaladePrice')}
              href="/luce-di-terra/marmellata-agrumi"
            />

          </div>
        </div>
      </section>

      {/* ── UNA FILIERA ── */}
      <section className={styles.filiera}>
        <div className={styles.container}>
          <h3 className={styles.filieraTitle}>{filieraTitolo}</h3>
          {filieraBody
            ? filieraBody.split('\n\n').map((para, i) => (
                <p key={i} className={`body-2 ${styles.filieraBody}`}>{para}</p>
              ))
            : (
              <>
                <p className={`body-2 ${styles.filieraBody}`}>{t('lucePage.chain1')}</p>
                <p className={`body-2 ${styles.filieraBody}`}>{t('lucePage.chain2')}</p>
                <p className={`body-2 ${styles.filieraBody}`}>{t('lucePage.chain3')}</p>
              </>
            )
          }
        </div>
      </section>

      {/* ── BANNER FINALE ── */}
      <section className={styles.banner}>
        <div className={styles.bannerImgWrap}>
          <Image
            src="/images/luce-di-terra-promo.png"
            alt={t('lucePage.bannerAlt')}
            fill
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'var(--banner-pos, center top)' }}
          />
        </div>
        <div className={styles.bannerStrip}>
          <div className={styles.bannerText}>
            <p className={styles.bannerHeading}>{t('lucePage.bannerTitle')}</p>
            <p className={`body-2 ${styles.bannerSub}`}>{t('lucePage.bannerText')}</p>
          </div>
          <Link href="/shop" className={styles.bannerBtn}>Shop</Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
