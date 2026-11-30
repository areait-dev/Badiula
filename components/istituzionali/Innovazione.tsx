import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import ProdottoIntro from '@/components/prodotti/shared/ProdottoIntro';
import ShopBannerProdotto from '@/components/prodotti/shared/ShopBannerProdotto';
import FaqProdotto, { type FaqItem } from '@/components/prodotti/shared/FaqProdotto';
import SectionZigzag from './shared/SectionZigzag';
import { separaTitoli } from './shared/separaTitoli';
import type { PaginaInnovazione } from '@/lib/types';
import { useTranslations } from 'next-intl';

function boldMonitoraggio(html: string, termini: string[]): string {
  return termini.reduce(
    (out, term) => out.replace(new RegExp(`(<strong[^>]*>\\s*)?${term}(\\s*</strong>)?`, 'i'), (m, open, close) =>
      open && close ? m : `<strong>${term}</strong>`,
    ),
    html,
  );
}

interface InnovazioneProps {
  data: PaginaInnovazione;
}

export default function Innovazione({ data: d }: InnovazioneProps) {
  const t = useTranslations();
  const FAQS: FaqItem[] = [
    {
      q: t('innovation.faq.q1'),
      a: t('innovation.faq.a1'),
    },
    {
      q: t('innovation.faq.q2'),
      a: t('innovation.faq.a2'),
    },
    {
      q: t('innovation.faq.q3'),
      a: t('innovation.faq.a3'),
    },
  ];
  const FALLBACK_SEZIONE_1_TESTO =
    (t.raw('innovation.section1Html') as string);
  const MONITORAGGIO_BOLD = [
    t('innovation.terms.sensors'),
    t('innovation.terms.stations'),
    t('innovation.terms.platforms'),
    t('innovation.terms.predictive'),
    t('innovation.terms.decisions'),
    t('innovation.terms.decisionsAlt'),
  ];
  const PARTNER_TITLES = [t('innovation.partners.university'), t('innovation.partners.district')];
  const FALLBACK_SEZIONE_2_TESTO =
    (t.raw('innovation.section2Html') as string);
  const FALLBACK_SEZIONE_3_TESTO =
    (t.raw('innovation.section3Html') as string);

  return (
    <main>
      <ProdottoIntro
        rows={[{ text: d.heroTitolo || t('innovation.title') }]}
        align="left"
        subtitle={d.heroSottotitolo || t('innovation.subtitle')}
        body={[
          d.heroTesto ||
            t('innovation.intro'),
        ]}
      />

      <Reveal>
        <SectionZigzag
          title={d.sezione1Titolo || t('innovation.section1Title')}
          reverse
          image={{ src: d.sezione1Immagine || '/images/azienda-campi.png' }}
          imageAlt={t('innovation.section1Alt')}
        >
          <div dangerouslySetInnerHTML={{ __html: boldMonitoraggio(d.sezione1Testo || FALLBACK_SEZIONE_1_TESTO, MONITORAGGIO_BOLD) }} />
        </SectionZigzag>
      </Reveal>

      <Reveal>
        <SectionZigzag
          title={d.sezione2Titolo || t('innovation.section2Title')}
          image={{ src: d.sezione2Immagine || '/images/filiera.jpg' }}
          imageAlt={t('innovation.section2Alt')}
        >
          <div dangerouslySetInnerHTML={{ __html: d.sezione2Testo || FALLBACK_SEZIONE_2_TESTO }} />
        </SectionZigzag>
      </Reveal>

      <Reveal>
        <SectionZigzag
          title={d.sezione3Titolo || t('innovation.section3Title')}
          reverse
          image={{ src: d.sezione3Immagine || '/images/DSC_7619.jpg' }}
          imageAlt={t('innovation.section3Alt')}
        >
          <div dangerouslySetInnerHTML={{ __html: separaTitoli(d.sezione3Testo || FALLBACK_SEZIONE_3_TESTO, PARTNER_TITLES) }} />
        </SectionZigzag>
      </Reveal>

      <FaqProdotto items={FAQS} />

      <ShopBannerProdotto />

      <Footer />
    </main>
  );
}
