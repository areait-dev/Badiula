import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import ProdottoIntro from '@/components/prodotti/shared/ProdottoIntro';
import ShopBannerProdotto from '@/components/prodotti/shared/ShopBannerProdotto';
import FaqProdotto, { type FaqItem } from '@/components/prodotti/shared/FaqProdotto';
import SectionZigzag from './shared/SectionZigzag';
import CentralTitle from './shared/CentralTitle';
import styles from './shared/CentralTitle.module.css';
import type { PaginaFilieraLavorazione } from '@/lib/types';
import { useTranslations } from 'next-intl';

interface FilieraLavorazioneProps {
  data: PaginaFilieraLavorazione;
}

export default function FilieraLavorazione({ data: d }: FilieraLavorazioneProps) {
  const t = useTranslations();
  const FAQS: FaqItem[] = [
    {
      q: t('supplyChain.faq.q1'),
      a: t('supplyChain.faq.a1'),
    },
    {
      q: t('supplyChain.faq.q2'),
      a: t('supplyChain.faq.a2'),
    },
    {
      q: t('supplyChain.faq.q3'),
      a: t('supplyChain.faq.a3'),
    },
    {
      q: t('supplyChain.faq.q4'),
      a: t('supplyChain.faq.a4'),
    },
  ];
  const FALLBACK_SEZIONE_1_TESTO =
    (t.raw('supplyChain.section1Html') as string);
  const FALLBACK_SEZIONE_2_TESTO =
    (t.raw('supplyChain.section2Html') as string);
  const FALLBACK_SEZIONE_3_TESTO =
    (t.raw('supplyChain.section3Html') as string);

  return (
    <main>
      <ProdottoIntro
        rows={[
          { text: d.heroTitolo1 || t('supplyChain.title1') },
          { text: d.heroTitolo2 || t('supplyChain.title2'), indent: '1.5em' },
        ]}
        align="left"
        tightLineHeight
        subtitle={d.heroSottotitolo || t('supplyChain.subtitle')}
        subtitleNoWrap
        body={[
          d.heroTesto ||
            t('supplyChain.intro'),
        ]}
      />

      <Reveal>
        <SectionZigzag
          title={d.sezione1Titolo || t('supplyChain.section1Title')}
          reverse
          tallImage
          image={{ src: d.sezione1Immagine || '/images/magazzino-tre-quarti.jpg' }}
          imageAlt={t('supplyChain.section1Alt')}
        >
          <div dangerouslySetInnerHTML={{ __html: d.sezione1Testo || FALLBACK_SEZIONE_1_TESTO }} />
        </SectionZigzag>
      </Reveal>

      <Reveal>
        <CentralTitle pullUp={170} displayFont>
          <span className={styles.centralTitleRow}>{d.centralTitle1 || t('supplyChain.central1')}</span>
          <span className={styles.centralTitleRow}>{d.centralTitle2 || t('supplyChain.central2')}</span>
        </CentralTitle>

        <SectionZigzag
          title={d.sezione2Titolo || t('supplyChain.section2Title')}
          pullUp={160}
          image={{ src: d.sezione2Immagine || '/images/DSC_7769.jpg' }}
          imageAlt={t('supplyChain.section2Alt')}
        >
          <div dangerouslySetInnerHTML={{ __html: d.sezione2Testo || FALLBACK_SEZIONE_2_TESTO }} />
        </SectionZigzag>
      </Reveal>

      <Reveal>
        <SectionZigzag
          title={d.sezione3Titolo || t('supplyChain.section3Title')}
          italicTitle
          reverse
          pullUp={160}
          image={{ src: d.sezione3Immagine || '/images/magazzino-frontale.jpg', position: 'center' }}
          imageAlt={t('supplyChain.section3Alt')}
        >
          <div dangerouslySetInnerHTML={{ __html: d.sezione3Testo || FALLBACK_SEZIONE_3_TESTO }} />
        </SectionZigzag>
      </Reveal>

      <FaqProdotto items={FAQS} />

      <ShopBannerProdotto />

      <Footer />
    </main>
  );
}
