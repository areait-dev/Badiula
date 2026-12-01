import type { Metadata } from 'next';
import Image from 'next/image';
import FotoProdotto from '@/components/FotoProdotto';
import { Link } from '@/i18n/routing';
import Footer from '@/components/Footer';
import FaqAccordion from './FaqAccordion';
import styles from './page.module.css';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { rich } from '@/lib/rich';
import { pageMetadata } from '@/lib/seo';
import { harvestMonths } from '@/lib/data';
const HARVEST = harvestMonths('pompelmo');

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/coltivazioni/pompelmo', key: 'grapefruit' });
}

export default function PompelmoPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = useTranslations();
  const MONTHS = [t('calendar.short.jan'),t('calendar.short.feb'),t('calendar.short.mar'),t('calendar.short.apr'),t('calendar.short.may'),t('calendar.short.jun'),t('calendar.short.jul'),t('calendar.short.aug'),t('calendar.short.sep'),t('calendar.short.oct'),t('calendar.short.nov'),t('calendar.short.dec')];
  const FAQS = [
    {
      q: t('grapefruit.faq.q1'),
      a: t('grapefruit.faq.a1'),
    },
    {
      q: t('grapefruit.faq.q2'),
      a: t('grapefruit.faq.a2'),
    },
    {
      q: t('grapefruit.faq.q3'),
      a: t('grapefruit.faq.a3'),
    },
    {
      q: t('grapefruit.faq.q4'),
      a: t('grapefruit.faq.a4'),
    },
  ];

  return (
    <main className={styles.main}>

      {/* ── INTRO ── */}
      <section className={styles.intro}>
        <div className={styles.introHero}>
          <h1 className={styles.h1}>
            <span className={styles.h1Row}>{t('grapefruit.title1')}</span>
            <span className={styles.h1RowMid}>STAR RUBY</span>
          </h1>
          <h2 className={styles.h2}>{t('grapefruit.subtitle')}</h2>
        </div>
        <div className={styles.introBody}>
          <p>{t('grapefruit.intro1')}</p>
          <p style={{ marginTop: '2em' }}>{t('grapefruit.intro2')}</p>
        </div>
      </section>

      {/* ── CARATTERISTICHE: testo sx · cerchio dx ── */}
      <section className={styles.blockA}>
        <div className={styles.blockAContent}>
          <h3 className={styles.blockTitle}>{t('common.features')}</h3>
          <p className={styles.blockLead}>{t('grapefruit.traitsLead')}</p>
          <ul className={styles.blockList}>
            <li>{t.rich('grapefruit.traits.shape', { b: rich.b })}</li>
            <li>{t.rich('grapefruit.traits.peel', { b: rich.b })}</li>
            <li>{t.rich('grapefruit.traits.flesh', { b: rich.b })}</li>
            <li>{t.rich('grapefruit.traits.flavour', { b: rich.b })}</li>
            <li>{t.rich('bergamot.traits.organic', { b: rich.b })}</li>
          </ul>
        </div>
        <div className={styles.blockAVisual}>
          <div className={styles.imgWrapCircle}>
            <FotoProdotto
              src="/images/catalogo/pompelmo.jpg"
              alt={t('grapefruit.imageAlt')}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      {/* ── CALENDARIO DI RACCOLTA ── */}
      <section className={styles.calendar}>
        <div className={styles.container}>
          <h3 className={styles.calendarTitle}>{t('calendar.title')}</h3>
          <div className={styles.calendarBar} role="list">
            {MONTHS.map((m, i) => {
              const active = HARVEST.includes(i + 1);
              return (
                <div key={m} className={styles.calCol} role="listitem">
                  <span className={styles.calLabel}>{m}</span>
                  <span className={`${styles.calDot} ${active ? '' : styles.calDotOff}`} />
                </div>
              );
            })}
          </div>
          <div className={styles.calLegend}>
            <span><span className={styles.calDot} aria-hidden="true" />{' '}{t('calendar.inHarvest')}</span>
            <span><span className={`${styles.calDot} ${styles.calDotOff}`} aria-hidden="true" />{' '}{t('calendar.rest')}</span>
          </div>
        </div>
      </section>

      {/* ── USI CONSIGLIATI: solo testo, centrato (senza foto) ── */}
      <section className={`${styles.blockB} ${styles.blockBSolo}`}>
        <div className={styles.blockBContent}>
          <h3 className={styles.blockTitle}>{t('common.uses')}</h3>
          <p className={styles.blockLead}>{t('grapefruit.usesLead')}</p>
          <ul className={`${styles.blockList} ${styles.blockListDesc}`}>
            <li>{t.rich('grapefruit.uses.fresh', { b: rich.b })}</li>
            <li>{t.rich('grapefruit.uses.juice', { b: rich.b })}</li>
            <li>{t.rich('grapefruit.uses.mixology', { b: rich.b })}</li>
            <li>{t.rich('grapefruit.uses.cooking', { b: rich.b })}</li>
            <li>{t.rich('grapefruit.uses.pastry', { b: rich.b })}</li>
          </ul>
        </div>
      </section>

      {/* ── BANNER SHOP ── */}
      <section className={styles.banner}>
        <div className={styles.bannerYellow}>
          <div className={styles.bannerImgWrap}>
            <Image
              src="/images/luce-di-terra-promo.png"
              alt={t('banner.imageAlt')}
              fill
              sizes="100vw"
              style={{ objectFit: 'cover', objectPosition: 'var(--banner-pos, center top)' }}
            />
          </div>
        </div>
        <div className={styles.bannerGreen}>
          <div className={styles.bannerText}>
            <p className={styles.bannerHeading}>{t('banner.heading')}</p>
            <p className={styles.bannerSub}>{t('banner.sub')}</p>
          </div>
          <Link href="/shop" className={styles.bannerShopBtn}>Shop</Link>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={styles.faq}>
        <div className={styles.container}>
          <h2 className={styles.faqHeading}>FAQ</h2>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <Footer />
    </main>
  );
}
