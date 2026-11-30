import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import ProdottoIntro from '@/components/prodotti/shared/ProdottoIntro';
import ShopBannerProdotto from '@/components/prodotti/shared/ShopBannerProdotto';
import FaqProdotto, { type FaqItem } from '@/components/prodotti/shared/FaqProdotto';
import SectionZigzag from './shared/SectionZigzag';
import ImageBanner from './shared/ImageBanner';
import CentralTitle from './shared/CentralTitle';
import CertificazioneCard from './shared/CertificazioneCard';
import styles from './shared/SectionZigzag.module.css';
import cardStyles from './shared/CertificazioneCard.module.css';
import type { PaginaCertificazioni } from '@/lib/types';
import { useTranslations } from 'next-intl';

interface CertificazioniProps {
  data: PaginaCertificazioni;
}

export default function Certificazioni({ data: d }: CertificazioniProps) {
  const t = useTranslations();
  const FAQS: FaqItem[] = [
    {
      q: t('certifications.faq.q1'),
      a: t('certifications.faq.a1'),
    },
    {
      q: t('certifications.faq.q2'),
      a: t('certifications.faq.a2'),
    },
    {
      q: t('certifications.faq.q3'),
      a: t('certifications.faq.a3'),
    },
    {
      q: t('certifications.faq.q4'),
      a: t('certifications.faq.a4'),
    },
  ];
  const FALLBACK_QUALITA_TESTO =
    (t.raw('certifications.qualityHtml') as string).replace('__0__', styles.subheadingLg).replace('__1__', styles.subheadingLg);
  const FALLBACK_RICONOSCIMENTI_TESTO =
    (t.raw('certifications.awardsHtml') as string);

  return (
    <main>
      <ProdottoIntro
        rows={[{ text: d.heroTitolo || t('certifications.title') }]}
        align="left"
        subtitle={d.heroSottotitolo || t('certifications.subtitle')}
        subtitleNoWrap
        body={[
          d.heroTesto ||
            t('certifications.intro'),
        ]}
      />

      <Reveal>
        <CentralTitle pullUp={60} size="h3sm">{d.biologicheTitolo || t('certifications.organicTitle')}</CentralTitle>
        <div className={cardStyles.row}>
          <CertificazioneCard
            title={d.biologicheCard1Titolo || t('certifications.euOrganic.title')}
            description={
              d.biologicheCard1Testo ||
              t('certifications.euOrganic.text')
            }
            image={{ src: '/certificazioni/Biologico UE.jpg', alt: t('certifications.euOrganic.alt') }}
          />
          <CertificazioneCard
            title={d.biologicheCard2Titolo || 'Bio Suisse'}
            description={
              d.biologicheCard2Testo ||
              t('certifications.bioSuisse.text')
            }
            image={{ src: '/certificazioni/logo_bio_suisse_organic_pos.jpg', alt: 'Bio Suisse' }}
          />
        </div>
      </Reveal>

      <Reveal>
        <ImageBanner
          src="/images/limoni.jpg"
          video="/videos/certificazioni-limoni.mp4"
          alt={t('certifications.bannerAlt')}
          pullUp={60}
        />
      </Reveal>

      <Reveal>
        <SectionZigzag title={d.qualitaSicurezzaTitolo || t('certifications.qualityTitle')} noImage>
          <div dangerouslySetInnerHTML={{ __html: d.qualitaSicurezzaTesto || FALLBACK_QUALITA_TESTO }} />
        </SectionZigzag>
      </Reveal>

      <Reveal>
        <CentralTitle pullUp={60} size="h3sm">{d.tutelaOrigineTitolo || t('certifications.originTitle')}</CentralTitle>
        <div className={cardStyles.row}>
          <CertificazioneCard
            title={d.tutelaOrigineCard1Titolo || t('certifications.igp.title')}
            description={
              d.tutelaOrigineCard1Testo ||
              t('certifications.igp.text')
            }
            image={{ src: '/certificazioni/logo_ConsorzioTutela_AranciaRossaDiSIciliai.png', alt: t('certifications.igp.alt') }}
          />
          <CertificazioneCard
            title={d.tutelaOrigineCard2Titolo || t('certifications.district.title')}
            description={
              d.tutelaOrigineCard2Testo ||
              t('certifications.district.text')
            }
            image={{ src: '/certificazioni/logo-DistrettoAgrumiSicilia.png', alt: t('certifications.district.alt') }}
          />
        </div>
      </Reveal>

      <Reveal>
        <CentralTitle pullUp={100} size="h3">{d.riconoscimentiTitolo || t('certifications.awardsTitle')}</CentralTitle>

        <SectionZigzag
          title={t('certifications.farmTitle')}
          noWrapTitle
          pullUp={160}
          imageHeight="50vh"
          image={{ src: d.riconoscimentiImmagine || '/images/DSC_7723.jpg' }}
          imageAlt={t('certifications.farmAlt')}
        >
          <div
            dangerouslySetInnerHTML={{
              __html: (d.riconoscimentiTesto || FALLBACK_RICONOSCIMENTI_TESTO).replace(
                /^\s*(<(?:p|h[1-6]|div)[^>]*>\s*)?(<(?:strong|b)[^>]*>\s*)?Azienda\s+Didattica\s+accreditata\s*(<\/(?:strong|b)>\s*)?(<br\s*\/?>\s*)?(<\/(?:p|h[1-6]|div)>\s*)?/i,
                '',
              ),
            }}
          />
        </SectionZigzag>
      </Reveal>

      <FaqProdotto items={FAQS} />

      <ShopBannerProdotto />

      <Footer />
    </main>
  );
}
