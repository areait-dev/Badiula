import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import LegalPage from '@/components/legal/LegalPage';
import styles from '@/components/legal/LegalPage.module.css';
import { useTranslations } from 'next-intl';
import { rich } from '@/lib/rich';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/privacy-policy', key: 'privacy' });
}

export default function PrivacyPolicyPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = useTranslations();

  return (
    <LegalPage title={t('privacy.title')} updated={t('privacy.updatedDate')}>
      <div className={styles.section}>
        <h3 className={styles.h3}>{t('privacy.controllerTitle')}</h3>
        <p>{t.rich('privacy.controller', { b: rich.b })}</p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.h3}>{t('privacy.dataTitle')}</h3>
        <ul>
          <li>{t('privacy.dataLogs')}</li>
          <li>{t('privacy.dataContact')}</li>
          <li>{t('privacy.dataNewsletter')}</li>
          <li>{t('privacy.dataAnalytics')}</li>
        </ul>
      </div>

      <div className={styles.section}>
        <h3 className={styles.h3}>{t('privacy.recipientsTitle')}</h3>
        <p>{t('privacy.recipients')}</p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.h3}>{t('privacy.retentionTitle')}</h3>
        <p>{t('privacy.retention')}</p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.h3}>{t('privacy.rightsTitle')}</h3>
        <p>{t.rich('privacy.rights', { link: (chunks) => <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">{chunks}</a> })}</p>
      </div>
    </LegalPage>
  );
}
