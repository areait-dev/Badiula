import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import ProdottoIntro from '@/components/prodotti/shared/ProdottoIntro';
import ShopBannerProdotto from '@/components/prodotti/shared/ShopBannerProdotto';
import FaqProdotto, { type FaqItem } from '@/components/prodotti/shared/FaqProdotto';
import SectionZigzag from './shared/SectionZigzag';
import { separaTitoli, evidenzia } from './shared/separaTitoli';
import styles from './shared/SectionZigzag.module.css';
import type { PaginaSostenibilita } from '@/lib/types';
import { useTranslations } from 'next-intl';

interface SostenibilitaProps {
  data: PaginaSostenibilita;
}

export default function Sostenibilita({ data: d }: SostenibilitaProps) {
  const t = useTranslations();
  const FAQS: FaqItem[] = [
    {
      q: t('sustainability.faq.q1'),
      a: t('sustainability.faq.a1'),
    },
    {
      q: t('sustainability.faq.q2'),
      a: t('sustainability.faq.a2'),
    },
    {
      q: t('sustainability.faq.q3'),
      a: t('sustainability.faq.a3'),
    },
  ];
  const FALLBACK_SEZIONE_1_TESTO =
    (t.raw('sustainability.section1Html') as string);
  const FALLBACK_SEZIONE_2_TESTO =
    (t.raw('sustainability.section2Html') as string).replace('__0__', styles.subheading);

  return (
    <main>
      <ProdottoIntro
        rows={[{ text: d.heroTitolo || t('sustainability.title') }]}
        align="left"
        subtitle={d.heroSottotitolo || t('sustainability.subtitle')}
        subtitleNoWrap
        body={
          d.heroTesto
            ? d.heroTesto.split('\n')
            : [
                t('sustainability.intro1'),
                t('sustainability.intro2'),
              ]
        }
      />

      <Reveal>
        <SectionZigzag
          title={d.sezione1Titolo || t('sustainability.section1Title')}
          image={{ src: d.sezione1Immagine || '/images/magazzino-frontale.jpg' }}
          imageAlt={t('sustainability.section1Alt')}
          imageHeight="110vh"
        >
          <div dangerouslySetInnerHTML={{ __html: evidenzia(separaTitoli(d.sezione1Testo || FALLBACK_SEZIONE_1_TESTO, [t('sustainability.terms.solarTitle')]), [t('sustainability.terms.solar'), t('sustainability.terms.storage'), t('sustainability.terms.selfSufficient')]) }} />
        </SectionZigzag>
      </Reveal>

      <Reveal>
        <SectionZigzag
          title={d.sezione2Titolo || t('sustainability.section2Title')}
          reverse
          pullUp={80}
          image={{ src: d.sezione2Immagine || '/images/DJI_0010.jpg' }}
          imageAlt={t('sustainability.section2Alt')}
          imageHeight="110vh"
        >
          <div dangerouslySetInnerHTML={{ __html: evidenzia(separaTitoli(d.sezione2Testo || FALLBACK_SEZIONE_2_TESTO, [t('sustainability.terms.lowImpact')]), [t('sustainability.terms.ponds'), t('sustainability.terms.drip'), t('sustainability.terms.monitoring'), t('innovation.partners.district'), t('innovation.partners.university')]) }} />
        </SectionZigzag>
      </Reveal>

      <FaqProdotto items={FAQS} />

      <ShopBannerProdotto />

      <Footer />
    </main>
  );
}
