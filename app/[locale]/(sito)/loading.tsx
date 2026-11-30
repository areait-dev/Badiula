'use client';

import { useTranslations } from 'next-intl';
import styles from './loading.module.css';

export default function Loading() {
  const t = useTranslations('common');
  return (
    <div className={styles.wrap} role="status" aria-label={t('loading')}>
      <span className={styles.dot} />
      <span className={styles.dot} />
      <span className={styles.dot} />
    </div>
  );
}
