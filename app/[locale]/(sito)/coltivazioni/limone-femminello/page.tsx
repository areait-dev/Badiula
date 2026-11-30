import type { Metadata } from 'next';
import Image from 'next/image';
import FotoProdotto from '@/components/FotoProdotto';
import { Link } from '@/i18n/routing';
import Footer from '@/components/Footer';
import styles from './page.module.css';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { rich } from '@/lib/rich';
import { pageMetadata } from '@/lib/seo';
const HARVEST = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]; // calendario 12 mesi, nessun periodo di riposo

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/coltivazioni/limone-femminello', key: 'lemon' });
}

export default function LimoneFemminelloPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = useTranslations();
  const MONTHS = [t('calendar.short.jan'),t('calendar.short.feb'),t('calendar.short.mar'),t('calendar.short.apr'),t('calendar.short.may'),t('calendar.short.jun'),t('calendar.short.jul'),t('calendar.short.aug'),t('calendar.short.sep'),t('calendar.short.oct'),t('calendar.short.nov'),t('calendar.short.dec')];

  return (
    <main className={styles.main}>

      {/* ── INTRO ── */}
      <section className={styles.intro}>
        <div className={styles.introHero}>
          <h1 className={styles.h1}>
            <span className={styles.h1Row}>{t('lemon.title1')}</span>
            <span className={styles.h1RowMid}>{t('lemon.title2')}</span>
            <span className={styles.h1Row}>{t('lemon.title3')}</span>
          </h1>
          <h2 className={styles.h2}>{t('lemon.subtitle')}</h2>
        </div>
        <div className={styles.introBody}>
          <p>{t('lemon.intro1')}</p>
          <p style={{ marginTop: '2em' }}>{t('lemon.intro2')}</p>
        </div>
      </section>

      {/* ── CARATTERISTICHE: testo sx · cerchio dx ── */}
      <section className={styles.blockA}>
        <div className={styles.blockAContent}>
          <h3 className={styles.blockTitle}>{t('common.features')}</h3>
          <p className={styles.blockLead}>{t('lemon.traitsLead')}</p>
          <ul className={styles.blockList}>
            <li>{t.rich('lemon.traits.peel', { b: rich.b })}</li>
            <li>{t.rich('lemon.traits.flesh', { b: rich.b })}</li>
            <li>{t.rich('lemon.traits.flavour', { b: rich.b })}</li>
            <li>{t.rich('lemon.traits.flowering', { b: rich.b })}</li>
            <li>{t.rich('lemon.traits.uses', { b: rich.b })}</li>
          </ul>
        </div>
        <div className={styles.blockAVisual}>
          <div className={styles.imgWrapCircle}>
            <FotoProdotto
              src="/images/catalogo/limone.jpg"
              alt={t('catalog.limone-femminello.name')}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              style={{ objectFit: 'cover', objectPosition: '50% 44%' }}
            />
          </div>
        </div>
      </section>

      {/* ── TRE RACCOLTI: riquadro sx · testo dx ── */}
      <section className={styles.blockB}>
        <div className={styles.blockBVisual}>
          <div className={`${styles.imgWrapRect} ${styles.imgWrapSquare}`}>
            <video
              className={styles.videoFill}
              src="/videos/dsc-7644_web.mp4"
              poster="/images/poster-limone-raccolti.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
          </div>
        </div>
        <div className={styles.blockBContent}>
          <h3 className={styles.blockTitle}>{t.rich('lemon.harvests.title', { br: rich.br })}</h3>
          <p className={styles.blockLead}>{t('lemon.harvests.lead')}</p>
          <ul className={`${styles.blockList} ${styles.blockListDesc}`}>
            <li>{t.rich('lemon.harvests.primofiore', { b: rich.b, i: rich.i })}</li>
            <li>{t.rich('lemon.harvests.bianchetto', { b: rich.b, i: rich.i })}</li>
            <li>{t.rich('lemon.harvests.verdelli', { b: rich.b, i: rich.i })}</li>
          </ul>
        </div>
      </section>

      {/* ── CALENDARIO ── */}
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
          <p className={styles.blockLead}>{t('lemon.usesLead')}</p>
          <ul className={styles.blockList}>
            <li>{t.rich('lemon.uses.juice', { b: rich.b })}</li>
            <li>{t.rich('lemon.uses.pastry', { b: rich.b })}</li>
            <li>{t.rich('lemon.uses.mixology', { b: rich.b })}</li>
            <li>{t.rich('lemon.uses.cooking', { b: rich.b })}</li>
            <li>{t.rich('lemon.uses.preserves', { b: rich.b })}</li>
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

      <Footer />
    </main>
  );
}
