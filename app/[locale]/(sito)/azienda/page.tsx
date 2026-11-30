import type { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import Image from 'next/image';
import Footer from '@/components/Footer';
import AziendaHeroVideo from '@/components/azienda/AziendaHeroVideo';
import { getPaginaAzienda } from '@/lib/wordpress';
import styles from './page.module.css';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/azienda', key: 'azienda', wpSlug: 'azienda' });
}

export default async function AziendaPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = await getTranslations();
  const it = params.locale === 'it';
  const d = await getPaginaAzienda();

  // Campo WordPress nella lingua corrente; se è vuoto, il testo di messages/
  const testo = (campoIt: string, campoEn: string, key: string) =>
    (it ? campoIt : campoEn) || t(`company.${key}`);

  const heroLabel = testo(d.heroLabelIt, d.heroLabelEn, 'label');
  const heroTitle = testo(d.heroTitoloIt, d.heroTitoloEn, 'title');
  const heroBody = testo(d.heroBodyIt, d.heroBodyEn, 'heroBody');
  const filosofiaBody = testo(d.filosofiaBodyIt, d.filosofiaBodyEn, 'philosophyBody');
  const quote = testo(d.quoteIt, d.quoteEn, 'quote');
  const culturaTitolo = testo(d.culturaTitoloIt, d.culturaTitoloEn, 'cultureTitle');
  const culturaBody = testo(d.culturaBodyIt, d.culturaBodyEn, 'cultureBody');
  const manifesto = testo(d.manifestoIt, d.manifestoEn, 'manifesto');
  const visionLabel = testo(d.visionLabelIt, d.visionLabelEn, 'visionLabel');
  // In italiano Vision e Mission vengono dal repo, non da WordPress
  const visionBody = testo('', d.visionBodyEn, 'visionBody');
  const missionLabel = testo(d.missionLabelIt, d.missionLabelEn, 'missionLabel');
  const missionBody = testo('', d.missionBodyEn, 'missionBody');
  const territorioTitolo = testo(d.territorioTitoloIt, d.territorioTitoloEn, 'territoryTitle');
  const territorioBody = testo(d.territorioBodyIt, d.territorioBodyEn, 'territoryBody');

  return (
    <main className={styles.main}>

      {/* 0. Hero minimale */}
      <section className={styles.hero}>
        <h1 className={styles.heroLabel}>{heroLabel}</h1>
      </section>

      {/* 1. Quattro generazioni: video sx | testo dx */}
      <section className={styles.grid}>
        <div className={styles.imgWrap}>
          <AziendaHeroVideo />
        </div>
        <div className={styles.textBlock}>
          <h2 className={styles.heroTitle} style={{ whiteSpace: 'pre-line' }}>
            {heroTitle}
          </h2>
          <p className={`${styles.body} ${styles.bodyHero}`} style={{ whiteSpace: 'pre-line' }}>{heroBody}</p>
        </div>
      </section>

      {/* 2. Filosofia: testo sx | immagine verticale dx */}
      <section className={`${styles.grid} ${styles.gridReverse}`}>
        <div className={styles.textBlock}>
          <p className={`${styles.body} ${styles.bodyHero}`} style={{ whiteSpace: 'pre-line' }}>{filosofiaBody}</p>
        </div>
        <div className={`${styles.imgWrap} ${styles.imgTall}`}>
          <Image
            src={d.filosofiaImmagine ?? '/DJI_0022.jpg'}
            alt={t('company.philosophyAlt')}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectFit: 'cover' }}
          />
        </div>
      </section>

      {/* 3. Citazione */}
      <section className={styles.quoteSection} aria-label={t('company.quoteLabel')}>
        <div className={styles.quoteText}>
          {quote.split('\n').map((line, i) => (
            <span key={i} className={styles.quoteLine}>{line}</span>
          ))}
        </div>
      </section>

      {/* 4. Cultura: immagine sx | testo dx */}
      <section className={styles.grid}>
        <div className={styles.imgWrap}>
          <Image
            src={d.culturaImmagine ?? '/images/panorama.jpg'}
            alt={t('company.cultureAlt')}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div className={styles.textBlock}>
          <h3 className={styles.h3}>{culturaTitolo}</h3>
          <p className={`${styles.body} ${styles.bodyHero}`} style={{ whiteSpace: 'pre-line' }}>{culturaBody}</p>
        </div>
      </section>

      {/* 5. Manifesto */}
      <section className={styles.manifestoSection} aria-label={t('company.manifestoLabel')}>
        <p className={styles.manifesto} style={{ whiteSpace: 'pre-line' }}>
          {manifesto}
        </p>
      </section>

      {/* Immagine full-width dopo manifesto */}
      <div className={styles.fullImg}>
        <Image
          src="/images/drone1.jpg"
          alt={t('company.droneAlt')}
          fill
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          priority
        />
      </div>

      {/* 6. Vision & Mission */}
      <section className={styles.vmSection}>
        <article className={styles.vmBlock}>
          <h2 className={styles.vmLabel}>{visionLabel}</h2>
          <p className={styles.body}>{visionBody}</p>
        </article>
        <div className={styles.vmDivider} aria-hidden="true" />
        <article className={styles.vmBlock}>
          <h2 className={styles.vmLabel}>{missionLabel}</h2>
          <p className={styles.body}>{missionBody}</p>
        </article>
      </section>

      {/* Immagine full-width "Tra il mare e l'Etna" - spostata qui, sopra la mappa */}
      <div className={styles.fullImg}>
        <Image
          src={d.territorioImmagine ?? '/images/foto-copertina.png'}
          alt={t('company.territoryAlt')}
          fill
          sizes="100vw"
          style={{ objectFit: 'cover', filter: 'brightness(0.75)' }}
        />
      </div>

      {/* 7. Territorio: testo sx | Google Maps dx */}
      <section className={`${styles.grid} ${styles.gridLast}`}>
        <div className={styles.textBlock}>
          <h2 className={styles.h2}>{territorioTitolo}</h2>
          <p className={styles.body}>{territorioBody}</p>
        </div>
        <div className={`${styles.imgWrap} ${styles.imgDark}`}>
          <iframe
            title={t('company.mapTitle')}
            src="https://maps.google.com/maps?q=Badiula,+C.da+Badiula+San+Leonardo,+96013+Carlentini+SR&z=16&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, display: 'block', position: 'absolute', inset: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}
