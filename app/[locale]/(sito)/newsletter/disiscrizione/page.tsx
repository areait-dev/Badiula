import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Footer from '@/components/Footer';
import styles from '@/components/legal/LegalPage.module.css';
import Unsubscribe from './Unsubscribe';

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'meta' });
  return { title: t('newsletter.title'), robots: { index: false, follow: false } };
}

export default async function DisiscrizionePage({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  const t = await getTranslations('newsletterUnsubscribe');

  return (
    <main>
      <div className={styles.page}>
        <h1 className={styles.title}>{t('title')}</h1>
        <div className={styles.body}>
          <Unsubscribe />
        </div>
      </div>
      <Footer />
    </main>
  );
}
