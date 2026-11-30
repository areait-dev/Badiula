import Image from 'next/image';
import styles from './SitoInCostruzione.module.css';
import { useTranslations } from 'next-intl';
import { rich } from '@/lib/rich';

export default function SitoInCostruzione() {
  const t = useTranslations();

  return (
    <div className={styles.page}>
      <h1 className={styles.titolo}>{t('construction.title')}</h1>

      <div className={styles.banner}>
        <div className={styles.loghi}>
          <Image src="/loghi-pnrr/ue.png" alt={t('pnrr.euAlt')} width={160} height={64} quality={100} style={{ width: 'auto', height: '44px', objectFit: 'contain' }} />
          <Image src="/loghi-pnrr/italiadomani.png" alt="Italiadomani" width={160} height={64} quality={100} style={{ width: 'auto', height: '44px', objectFit: 'contain' }} />
          <Image src="/loghi-pnrr/ministero.png" alt={t('pnrr.ministryAlt')} width={160} height={64} quality={100} style={{ width: 'auto', height: '44px', objectFit: 'contain' }} />
          <Image src="/loghi-pnrr/invitalia.png" alt="Invitalia" width={160} height={64} quality={100} style={{ width: 'auto', height: '44px', objectFit: 'contain' }} />
        </div>

        <p className={`body-2 ${styles.testo}`}>{t.rich('pnrr.description', { br: rich.br })}</p>

        <p className={`body-2 ${styles.testoUpper}`}>{t.rich('pnrr.project', { br: rich.br })}</p>

        <p className={`body-2 ${styles.testoProponente}`}>{t.rich('pnrr.applicant', { br: rich.br })}</p>
      </div>
    </div>
  );
}
