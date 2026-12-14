import { getLocale, getTranslations } from 'next-intl/server';
import Logo from '@/components/Logo';
import BannerPNRR from '@/components/BannerPNRR';
import FooterForm from '@/components/FooterForm';
import NewsletterForm from '@/components/NewsletterForm';
import { getGlobalOptions } from '@/lib/wordpress';
import CookiePreferencesLink from '@/components/CookiePreferencesLink';
import styles from './Footer.module.css';

export default async function Footer() {
  const t = await getTranslations();

  const [locale, opts] = await Promise.all([getLocale(), getGlobalOptions()]);
  const it = locale === 'it';

  const quote = (it ? opts.footerQuoteIt : opts.footerQuoteEn) ||
    t('footer.quote');
  const formTitle = (it ? opts.footerFormTitleIt : opts.footerFormTitleEn) || t('footer.formTitle');
  const indirizzo = opts.indirizzo || 'C.da Badiula San Leonardo\n96013 Carlentini (SR)';
  const pIva = opts.pIva || '01796500898';
  const facebook = opts.facebook || 'https://facebook.com/badiula';
  const linkedin = opts.linkedin || 'https://linkedin.com/company/badiula';
  const instagram = opts.instagram || 'https://instagram.com/badiula';
  const whatsapp = opts.whatsapp ? `https://wa.me/${opts.whatsapp.replace(/\D/g, '')}` : 'https://wa.me/390950000000';

  return (
    <footer className={styles.footer} id="contatti">
      <div className={styles.grid}>
        <div className={styles.left}>
          <p className={styles.quote} style={{ whiteSpace: 'pre-line' }}>{quote}</p>
          <div className={styles.logo}><Logo size={44} light /></div>
          <p className={`body-2 ${styles.info}`}>
            Agriturismi Badiula Soc. Cons. A.r.l
            <br />{t('footer.vat')}{' '}{pIva}
            <br />
            {indirizzo.split('\n').map((line, i) => (
              <span key={i}>{line}{i < indirizzo.split('\n').length - 1 && <br />}</span>
            ))}
          </p>
          <ul className={`body-2 ${styles.contacts}`}>
            {[opts.telefono, opts.whatsapp].filter(Boolean).map((numero) => (
              <li key={numero}>
                <a href={`tel:${numero.replace(/\s/g, '')}`}>{numero}</a>
              </li>
            ))}
            {opts.email && (
              <li><a href={`mailto:${opts.email}`}>{opts.email}</a></li>
            )}
          </ul>
          <div className={styles.social}>
            <a href={facebook} aria-label={t('footer.facebook')} target="_blank" rel="noopener noreferrer">
              <svg aria-hidden="true" focusable="false" width={32} height={32}><use href="/social-icons.svg#icon-facebook" /></svg>
            </a>
            <a href={linkedin} aria-label={t('footer.linkedin')} target="_blank" rel="noopener noreferrer">
              <svg aria-hidden="true" focusable="false" width={32} height={32}><use href="/social-icons.svg#icon-linkedin" /></svg>
            </a>
            <a href={instagram} aria-label={t('footer.instagram')} target="_blank" rel="noopener noreferrer">
              <svg aria-hidden="true" focusable="false" width={32} height={32}><use href="/social-icons.svg#icon-instagram" /></svg>
            </a>
            <a href={whatsapp} aria-label={t('footer.whatsapp')} target="_blank" rel="noopener noreferrer">
              <svg aria-hidden="true" focusable="false" width={32} height={32}><use href="/social-icons.svg#icon-whatsapp" /></svg>
            </a>
          </div>
          <NewsletterForm />
          <CookiePreferencesLink className={styles.cookiePrefs} />
          <BannerPNRR />
        </div>

        <FooterForm formTitle={formTitle} />
      </div>
      <p className={`body-2 ${styles.powered}`}>
        Powered by{' '}
        <a href="https://promocommunication.it" target="_blank" rel="noopener noreferrer">
          Promo Communication
        </a>
      </p>
    </footer>
  );
}
