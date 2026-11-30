import styles from './CalendarioRaccolta.module.css';
import { useTranslations } from 'next-intl';

interface CalendarioRaccoltaProps {
  /** Mesi attivi espressi come indici 1–12 */
  activeMonths: number[];
}

export default function CalendarioRaccolta({ activeMonths }: CalendarioRaccoltaProps) {
  const t = useTranslations();
  const LABELS = [t('calendar.short.jan'),t('calendar.short.feb'),t('calendar.short.mar'),t('calendar.short.apr'),t('calendar.short.may'),t('calendar.short.jun'),t('calendar.short.jul'),t('calendar.short.aug'),t('calendar.short.sep'),t('calendar.short.oct'),t('calendar.short.nov'),t('calendar.short.dec')];

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h3 className={styles.title}>{t('calendar.title')}</h3>

        <div className={styles.bar} role="list">
          {LABELS.map((label, i) => {
            const active = activeMonths.includes(i + 1);
            return (
              <div key={label} className={styles.col} role="listitem">
                <span className={styles.label}>{label}</span>
                <span
                  className={`${styles.dot} ${active ? '' : styles.dotOff}`}
                  aria-label={active ? t('calendar.inHarvest') : t('calendar.rest')}
                />
              </div>
            );
          })}
        </div>

        <div className={styles.legend} aria-label={t('calendar.legend')}>
          <span>
            <span className={styles.dot} aria-hidden="true" />{t('calendar.inHarvest')}</span>
          <span>
            <span className={`${styles.dot} ${styles.dotOff}`} aria-hidden="true" />{t('calendar.rest')}</span>
        </div>
      </div>
    </section>
  );
}
