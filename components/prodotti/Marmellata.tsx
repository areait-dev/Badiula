import Footer from '@/components/Footer';
import ProdottoIntro from './shared/ProdottoIntro';
import ProdottoVarieta from './shared/ProdottoVarieta';
import CalendarioRaccolta from './shared/CalendarioRaccolta';
import ProdottoEditoriale from './shared/ProdottoEditoriale';
import ShopBannerProdotto from './shared/ShopBannerProdotto';
import FaqProdotto, { type FaqItem } from './shared/FaqProdotto';
import { useTranslations } from 'next-intl';

export default function Marmellata() {
  const t = useTranslations();
  const FAQS: FaqItem[] = [
    {
      q: t('marmalade.faq.q1'),
      a: t('marmalade.faq.a1'),
    },
    {
      q: t('marmalade.faq.q2'),
      a: t('marmalade.faq.a2'),
    },
    {
      q: t('marmalade.faq.q3'),
      a: t('marmalade.faq.a3'),
    },
    {
      q: t('marmalade.faq.q4'),
      a: t('marmalade.faq.a4'),
    },
    {
      q: t('marmalade.faq.q5'),
      a: t('marmalade.faq.a5'),
    },
  ];

  return (
    <main>

      {/* 1. Intro */}
      <ProdottoIntro
        rows={[
          { text: t('marmalade.title1') },
          { text: t('marmalade.title2'), indent: '1.2em' },
          { text: t('marmalade.title3'), indent: '0.4em' },
        ]}
        align="left"
        subtitle={t('marmalade.subtitle')}
        body={[
          t('marmalade.intro1'),
          t('marmalade.intro2'),
        ]}
      />

      {/* 2. Varietà - le marmellate (immagine sx, testo dx) */}
      <ProdottoVarieta
        name={t('marmalade.range.name')}
        slogan={t('marmalade.range.slogan')}
        image={{
          src: '/images/luce-di-terra-promo.png',
          alt: t('marmalade.range.alt'),
        }}
      >
        <dl>
          <dt>{t('marmalade.range.bloodOrange')}</dt>
          <dd>{t('marmalade.range.bloodOrangeText')}</dd>

          <dt>{t('marmalade.range.blondOrange')}</dt>
          <dd>{t('marmalade.range.blondOrangeText')}</dd>

          <dt>{t('marmalade.range.lemon')}</dt>
          <dd>{t('marmalade.range.lemonText')}</dd>

          <dt>{t('marmalade.range.bergamot')}</dt>
          <dd>{t('marmalade.range.bergamotText')}</dd>

          <dt>{t('marmalade.range.grapefruit')}</dt>
          <dd>{t('marmalade.range.grapefruitText')}</dd>

          <dt>{t('common.formats')}</dt>
          <dd>{t('marmalade.range.formats')}</dd>
        </dl>
      </ProdottoVarieta>

      {/* 3. Varietà - produzione artigianale (immagine dx, testo sx) */}
      <ProdottoVarieta
        name={t('marmalade.craft.name')}
        slogan={t('marmalade.craft.slogan')}
        image={{
          src: '/images/luce-di-terra.jpg',
          alt: t('marmalade.craft.alt'),
        }}
        reverse
      >
        <p>{t('marmalade.craft.text1')}</p>
        <p>{t('marmalade.craft.text2')}</p>
      </ProdottoVarieta>

      {/* 4. Calendario raccolta agrumi - inverno/primavera */}
      <CalendarioRaccolta activeMonths={[1, 2, 3, 4, 12]} />

      {/* 5. Editoriale */}
      <ProdottoEditoriale title={t('marmalade.editorial.title')}>
        <p>{t('marmalade.editorial.text1')}</p>
        <p>{t('marmalade.editorial.text2')}</p>
      </ProdottoEditoriale>

      {/* 6. Banner CTA shop */}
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
