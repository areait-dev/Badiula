'use client';

import { useEffect, useState } from 'react';
import { Link } from '@/i18n/routing';
import styles from './CookieConsent.module.css';
import { OPEN_PREFERENCES_EVENT, getConsent, setConsent } from '@/lib/cookieConsent';
import { useTranslations } from 'next-intl';

export default function CookieConsent() {
  const t = useTranslations();

  const [visible, setVisible] = useState(false);
  const [hadStoredConsent, setHadStoredConsent] = useState(false);

  useEffect(() => {
    const existing = getConsent();
    setHadStoredConsent(existing !== null);
    if (existing === null) setVisible(true);

    const onOpenPreferences = () => setVisible(true);
    window.addEventListener(OPEN_PREFERENCES_EVENT, onOpenPreferences);
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, onOpenPreferences);
  }, []);

  if (!visible) return null;

  const choose = (status: 'accepted' | 'rejected') => {
    setConsent(status);
    setHadStoredConsent(true);
    setVisible(false);
  };

  const close = () => {
    // Chiusura con X: per impostazione predefinita non attiva strumenti non necessari,
    // salvo che l'utente abbia gia' una scelta salvata (riapertura da "Gestisci preferenze").
    if (!hadStoredConsent) setConsent('rejected');
    setVisible(false);
  };

  return (
    <div className={styles.banner} role="dialog" aria-label={t('cookieBanner.label')}>
      <button className={styles.close} onClick={close} aria-label={t('cookieBanner.close')}>
        &times;
      </button>
      <p className={styles.text}>{t.rich('cookieBanner.text', { link: (chunks) => <Link className={styles.link} href="/cookie-policy">{chunks}</Link> })}</p>
      <div className={styles.actions}>
        <button className={`${styles.btn} ${styles.reject}`} onClick={() => choose('rejected')}>{t('cookieBanner.reject')}</button>
        <button className={`${styles.btn} ${styles.accept}`} onClick={() => choose('accepted')}>{t('cookieBanner.accept')}</button>
      </div>
    </div>
  );
}
