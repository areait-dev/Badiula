import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import styles from './ShopBannerProdotto.module.css';

interface ShopBannerProdottoProps {
  heading?: string;
  sub?: string;
}

export default function ShopBannerProdotto({
  heading,
  sub,
}: ShopBannerProdottoProps) {
  const t = useTranslations('banner');
  return (
    <section className={styles.banner}>
      <div className={styles.imgArea}>
        <Image
          src="/images/luce-di-terra-promo.png"
          alt={t('imageAlt')}
          fill
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'var(--banner-pos, center top)' }}
        />
      </div>
      <div className={styles.bar}>
        <div className={styles.text}>
          <p className={styles.heading}>{heading ?? t('heading')}</p>
          <p className={`body-2 ${styles.sub}`}>
            {sub ?? t('subShared')}
          </p>
        </div>
        <Link href="/shop" className="btn btn-outline-white">
          Shop
        </Link>
      </div>
    </section>
  );
}
