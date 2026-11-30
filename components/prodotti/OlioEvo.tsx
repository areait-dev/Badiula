import Footer from '@/components/Footer';
import ProdottoIntro from './shared/ProdottoIntro';
import ProdottoVarieta from './shared/ProdottoVarieta';
import CalendarioRaccolta from './shared/CalendarioRaccolta';
import ShopBannerProdotto from './shared/ShopBannerProdotto';
import FaqProdotto, { type FaqItem } from './shared/FaqProdotto';
import styles from './OlioEvo.module.css';
import { useTranslations } from 'next-intl';
import { rich } from '@/lib/rich';

export default function OlioEvo() {
  const t = useTranslations();
  const FAQS: FaqItem[] = [
    {
      q: t('oliveOil.faq.q1'),
      a: t('oliveOil.faq.a1'),
    },
    {
      q: t('oliveOil.faq.q2'),
      a: t('oliveOil.faq.a2'),
    },
    {
      q: t('oliveOil.faq.q3'),
      a: t('oliveOil.faq.a3'),
    },
    {
      q: t('oliveOil.faq.q4'),
      a: t('oliveOil.faq.a4'),
    },
    {
      q: t('oliveOil.faq.q5'),
      a: t('oliveOil.faq.a5'),
    },
  ];

  return (
    <main className={styles.main}>

      {/* 1. Intro - titolo H1, sottotitolo H3 italic, corpo body-1 */}
      <ProdottoIntro
        rows={[
          { text: t('oliveOil.title1') },
          { text: t('oliveOil.title2'), indent: '1.5em' },
          { text: t('oliveOil.title3') },
        ]}
        align="left"
        subtitle={t('oliveOil.subtitle')}
        body={[
          t('oliveOil.intro1'),
          t('oliveOil.intro2'),
        ]}
      />

      {/* 2. Varietà - sezione caratteristiche dell'olio (immagine sx, testo dx) */}
      <ProdottoVarieta
        name={t('oliveOil.features.name')}
        slogan={t('oliveOil.features.slogan')}
        image={{
          src: '/images/olio-caratteristiche.jpg',
          alt: t('oliveOil.features.alt'),
        }}
      >
        <dl>
          <dt>{t('oliveOil.features.cultivar')}</dt>
          <dd>{t('oliveOil.features.cultivarValue')}</dd>

          <dt>{t('oliveOil.features.category')}</dt>
          <dd>{t('oliveOil.features.categoryValue')}</dd>

          <dt>{t('oliveOil.features.area')}</dt>
          <dd>{t('oliveOil.features.areaValue')}</dd>

          <dt>{t('oliveOil.features.harvest')}</dt>
          <dd>{t('oliveOil.features.harvestValue')}</dd>

          <dt>{t('oliveOil.features.extraction')}</dt>
          <dd>{t('oliveOil.features.extractionValue')}</dd>

          <dt>{t('oliveOil.features.profile')}</dt>
          <dd>{t('oliveOil.features.profileValue')}</dd>

          <dt>{t('common.formats')}</dt>
          <dd>250 ml · 500 ml · 750 ml</dd>
        </dl>
      </ProdottoVarieta>

      {/* 3. Varietà - usi consigliati (immagine dx, testo sx - reverse) */}
      <ProdottoVarieta
        name={t('oliveOil.uses.name')}
        slogan={t('oliveOil.uses.slogan')}
        noBorder
        reverse
        image={{
          src: '/images/olio-usi-consigliati.jpg',
          alt: t('oliveOil.uses.alt'),
          position: 'left center',
        }}
      >
        <p>{t('oliveOil.uses.lead')}</p>
        <ul>
          <li>{t.rich('oliveOil.uses.raw', { b: rich.b })}</li>
          <li>{t.rich('oliveOil.uses.fish', { b: rich.b })}</li>
          <li>{t.rich('oliveOil.uses.pasta', { b: rich.b })}</li>
          <li>{t.rich('oliveOil.uses.baking', { b: rich.b })}</li>
          <li>{t.rich('oliveOil.uses.tasting', { b: rich.b })}</li>
        </ul>
      </ProdottoVarieta>

      {/* 4. Calendario raccolta - ottobre e novembre */}
      <CalendarioRaccolta activeMonths={[10, 11]} />

      {/* 5. Banner CTA shop */}
      <ShopBannerProdotto
        heading={t('luceBanner.heading')}
        sub={t('luceBanner.sub')}
      />

      {/* 7. FAQ */}
      <FaqProdotto items={FAQS} />

      <Footer />
    </main>
  );
}
