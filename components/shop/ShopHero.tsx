import styles from './ShopHero.module.css';
import { useTranslations } from 'next-intl';

interface ShopHeroProps {
  total?: number;
  heroTitolo?: string;
  heroSottotitolo?: string;
}

export default function ShopHero({ total, heroTitolo, heroSottotitolo }: ShopHeroProps) {
  const t = useTranslations();

  return (
    <section className={styles.hero}>
      <div className={styles.grid}>
        {/* Left column */}
        <div className={styles.col}>
          <h1 className={styles.h1}>
            {heroTitolo || t('shopHero.title')}
          </h1>
          <h3 className={styles.h3}>{heroSottotitolo || t('shopHero.subtitle')}</h3>
          <p className={styles.body}>{t('shopHero.intro')}</p>
        </div>

        {/* Vertical divider */}
        <div className={styles.divider} aria-hidden="true" />

        {/* Right column */}
        <div className={styles.col}>
          <h2 className={styles.h2}>LUCE DI TERRA</h2>
          <p className={styles.body}>{t('shopHero.luceText')}</p>
        </div>
      </div>

      {/* Il contatore vive in ShopProductGrid (dipende dal filtro attivo); qui solo se passato */}
      {total !== undefined && (
        <div className={styles.footer}>
          <p className={`body-2 ${styles.count}`}>
            {String(total).padStart(2, '0')}{' '}{t('shopHero.available')}</p>
        </div>
      )}
    </section>
  );
}
