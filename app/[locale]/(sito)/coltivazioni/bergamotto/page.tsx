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
const HARVEST = harvestMonths('bergamotto');

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/coltivazioni/bergamotto', key: 'bergamot' });
}

export default function BergamottoPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = useTranslations();
  const MONTHS = [t('calendar.short.jan'),t('calendar.short.feb'),t('calendar.short.mar'),t('calendar.short.apr'),t('calendar.short.may'),t('calendar.short.jun'),t('calendar.short.jul'),t('calendar.short.aug'),t('calendar.short.sep'),t('calendar.short.oct'),t('calendar.short.nov'),t('calendar.short.dec')];
  const FAQS = [
    {
      q: t('bergamot.faq.q1'),
      a: t('bergamot.faq.a1'),
    },
    {
      q: t('bergamot.faq.q2'),
      a: t('bergamot.faq.a2'),
    },
    {
      q: t('bergamot.faq.q3'),
      a: t('bergamot.faq.a3'),
    },
    {
      q: t('bergamot.faq.q4'),
      a: t('bergamot.faq.a4'),
    },
  ];

  return (
    <main className={styles.main}>

      {/* ── INTRO ── */}
      <section className={styles.intro}>
        <div className={styles.introHero}>
          <h1 className={styles.h1}>
            <span className={styles.h1Row}>{t('bergamot.title1')}</span>
            <span className={styles.h1RowMid}>{t('bergamot.title2')}</span>
            <span className={styles.h1Row}>{t('bergamot.title3')}</span>
          </h1>
          <h2 className={styles.h2}>{t('bergamot.subtitle')}</h2>
        </div>
        <div className={styles.introBody}>
          <p>{t('bergamot.intro1')}</p>
          <p style={{ marginTop: '2em' }}>{t('bergamot.intro2')}</p>
        </div>
      </section>

      {/* ── CARATTERISTICHE: testo sx · cerchio dx ── */}
      <section className={styles.blockA}>
        <div className={styles.blockAContent}>
          <h3 className={styles.blockTitle}>{t('common.features')}</h3>
          <p className={styles.blockLead}>{t('bergamot.traitsLead')}</p>
          <ul className={styles.blockList}>
            <li>{t.rich('bergamot.traits.shape', { b: rich.b })}</li>
            <li>{t.rich('bergamot.traits.peel', { b: rich.b })}</li>
            <li>{t.rich('bergamot.traits.flesh', { b: rich.b })}</li>
            <li>{t.rich('bergamot.traits.aroma', { b: rich.b })}</li>
            <li>{t.rich('bergamot.traits.organic', { b: rich.b })}</li>
          </ul>
        </div>
        <div className={styles.blockAVisual}>
          <div className={styles.imgWrapCircle}>
            <FotoProdotto
              src="/images/catalogo/bergamotto.jpg"
              alt={t('bergamot.imageAlt')}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              style={{ objectFit: 'cover', objectPosition: '50% 52%' }}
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
          <p className={styles.blockLead}>{t('bergamot.usesLead')}</p>
          <ul className={`${styles.blockList} ${styles.blockListDesc}`}>
            <li>{t.rich('bergamot.uses.dining', { b: rich.b })}</li>
            <li>{t.rich('bergamot.uses.pastry', { b: rich.b })}</li>
            <li>{t.rich('bergamot.uses.mixology', { b: rich.b })}</li>
            <li>{t.rich('bergamot.uses.marmalade', { b: rich.b })}</li>
            <li>{t.rich('bergamot.uses.oil', { b: rich.b })}</li>
            <li>{t.rich('bergamot.uses.drinks', { b: rich.b })}</li>
          </ul>
        </div>
      </section>

      {/* ── PRODUZIONE DI NICCHIA ── */}
      <section className={styles.nicchia}>
        <div className={styles.container}>
          <h3 className={styles.nicchiaTitle}>{t('bergamot.niche.title')}</h3>
          <p className={styles.nicchiaBody}>{t('bergamot.niche.text1')}</p>
          <p className={styles.nicchiaBody}>{t('bergamot.niche.text2')}</p>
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
