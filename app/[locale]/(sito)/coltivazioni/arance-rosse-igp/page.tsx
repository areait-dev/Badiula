import type { Metadata } from 'next';
import Image from 'next/image';
import FotoProdotto from '@/components/FotoProdotto';
import { Link } from '@/i18n/routing';
import Footer from '@/components/Footer';
import FaqAccordion from './FaqAccordion';
import styles from './page.module.css';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';
import { harvestMonths } from '@/lib/data';
const HARVEST = harvestMonths('arance-rosse-igp');

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/coltivazioni/arance-rosse-igp', key: 'bloodOranges' });
}

export default function AranceRossePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = useTranslations();
  const MONTHS = [t('calendar.short.jan'),t('calendar.short.feb'),t('calendar.short.mar'),t('calendar.short.apr'),t('calendar.short.may'),t('calendar.short.jun'),t('calendar.short.jul'),t('calendar.short.aug'),t('calendar.short.sep'),t('calendar.short.oct'),t('calendar.short.nov'),t('calendar.short.dec')];
  const FAQS = [
    {
      q: t('bloodOranges.faq.q1'),
      a: t('bloodOranges.faq.a1'),
    },
    {
      q: t('bloodOranges.faq.q2'),
      a: t('bloodOranges.faq.a2'),
    },
    {
      q: t('bloodOranges.faq.q3'),
      a: t('bloodOranges.faq.a3'),
    },
    {
      q: t('bloodOranges.faq.q4'),
      a: t('bloodOranges.faq.a4'),
    },
  ];

  return (
    <main className={styles.main}>

      {/* ── INTRO ── */}
      <section className={styles.intro}>
        <div className={styles.introHero}>
          <h1 className={styles.h1}>
            <span className={styles.h1Row1}>{t('bloodOranges.title1')}</span>
            <span className={styles.h1Row2}>{t('bloodOranges.title2')}</span>
            <span className={styles.h1Row3}>{t('bloodOranges.title3')}</span>
          </h1>
          <h2 className={styles.h2}>{t('bloodOranges.subtitle')}</h2>
        </div>
        <div className={styles.introBody}>
          <p>{t('bloodOranges.intro1')}</p>
          <p>{t('bloodOranges.intro2')}</p>
        </div>
      </section>

      {/* ── VARIETÀ TAROCCO (testo sx · foto dx) ── */}
      <section className={styles.variety}>
        <div className={styles.varietyContent}>
          <h3 className={styles.varietyName}>TAROCCO</h3>
          <p className={styles.varietySlogan}>{t('bloodOranges.tarocco.slogan')}</p>
          <p className={styles.varietyDesc}>{t('bloodOranges.tarocco.text1')}</p>
          <p className={styles.varietyDesc} style={{ marginTop: '2em' }}>{t('bloodOranges.tarocco.text2')}</p>
        </div>
        <div className={styles.varietyVisual}>
          <div className={styles.varietyImgWrap}>
            <FotoProdotto
              src="/images/catalogo/arance-tarocco.jpg"
              alt={t('bloodOranges.tarocco.alt')}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              style={{ objectFit: 'cover', objectPosition: '50% 44%' }}
            />
          </div>
        </div>
      </section>

      {/* ── VARIETÀ MORO (foto sx · testo dx) ── */}
      <section className={`${styles.variety} ${styles.varietyReverse}`}>
        <div className={styles.varietyVisual}>
          <div className={styles.varietyImgWrap}>
            <FotoProdotto
              src="/images/catalogo/arance-moro.jpg"
              alt={t('bloodOranges.moro.alt')}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              style={{ objectFit: 'cover', objectPosition: '50% 35%' }}
            />
          </div>
        </div>
        <div className={styles.varietyContent}>
          <h3 className={styles.varietyName}>MORO</h3>
          <p className={styles.varietySlogan}>{t('bloodOranges.moro.slogan')}</p>
          <p className={styles.varietyDesc}>{t('bloodOranges.moro.text1')}</p>
          <p className={styles.varietyDesc} style={{ marginTop: '2em' }}>{t('bloodOranges.moro.text2')}</p>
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
                <div key={m} className={`${styles.calCol} ${active ? styles.calActive : ''}`} role="listitem">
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

      {/* ── COSA SIGNIFICA IGP ── */}
      <section className={styles.igp}>
        <div className={styles.container}>
          <h3 className={styles.igpTitle}>{t('bloodOranges.igp.title')}</h3>
          <p className={styles.igpBody}>{t('bloodOranges.igp.text1')}</p>
          <p className={styles.igpBody}>{t('bloodOranges.igp.text2')}</p>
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
