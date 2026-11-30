import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import LegalPage from '@/components/legal/LegalPage';
import { Link } from '@/i18n/routing';
import styles from '@/components/legal/LegalPage.module.css';
import { useTranslations } from 'next-intl';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return pageMetadata({ locale: params.locale, path: '/cookie-policy', key: 'cookie' });
}

export default function CookiePolicyPage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = useTranslations();

  return (
    <LegalPage title={t('cookiePolicy.title')} updated={t('cookiePolicy.updatedDate')}>
      <div className={styles.section}>
        <h3 className={styles.h3}>{t('cookiePolicy.whatTitle')}</h3>
        <p>{t('cookiePolicy.what')}</p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.h3}>{t('cookiePolicy.categoriesTitle')}</h3>
        <ul>
          <li>{t('cookiePolicy.technical')}</li>
          <li>{t('cookiePolicy.preferences')}</li>
          <li>{t('cookiePolicy.analytics')}</li>
        </ul>
        <p>{t('cookiePolicy.noMarketing')}</p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.h3}>{t('cookiePolicy.consentTitle')}</h3>
        <p>{t('cookiePolicy.consent')}</p>
      </div>

      <div className={styles.section}>
        <h3 className={styles.h3}>{t('cookiePolicy.browserTitle')}</h3>
        <p>{t.rich('cookiePolicy.browser', { link: (chunks) => <Link href="/privacy-policy">{chunks}</Link> })}</p>
      </div>
    </LegalPage>
  );
}
