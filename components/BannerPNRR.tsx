import Image from 'next/image';
import styles from './BannerPNRR.module.css';
import { useTranslations } from 'next-intl';
import { rich } from '@/lib/rich';

export default function BannerPNRR() {
  const t = useTranslations();

  return (
    <div className={styles.bannerPNRR}>
      <div className={styles.loghi}>
        <div className={styles.logoBox}><Image src="/loghi-pnrr/ue.png" alt={t('pnrr.euAlt')} width={160} height={64} quality={100} style={{ width: 'auto', height: '24px' }} /></div>
        <div className={styles.logoBox}><Image src="/loghi-pnrr/italiadomani.png" alt="Italiadomani" width={160} height={64} quality={100} style={{ width: 'auto', height: '24px' }} /></div>
        <div className={styles.logoBox}><Image src="/loghi-pnrr/ministero.png" alt={t('pnrr.ministryAlt')} width={160} height={64} quality={100} style={{ width: 'auto', height: '24px' }} /></div>
        <div className={styles.logoBox}><Image src="/loghi-pnrr/invitalia.png" alt="Invitalia" width={160} height={64} quality={100} style={{ width: 'auto', height: '24px' }} /></div>
      </div>

      <p className={`body-2 ${styles.testo}`}>{t.rich('pnrr.description', { br: rich.br })}</p>

      <p className={`body-2 ${styles.testoUpper}`}>{t.rich('pnrr.project', { br: rich.br })}</p>

      <p className={`body-2 ${styles.testoProponente}`}>{t.rich('pnrr.applicant', { br: rich.br })}</p>
    </div>
  );
}
