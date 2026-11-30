'use client';

import { Fragment } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { routing, usePathname, useRouter, type Locale } from '@/i18n/routing';

interface LanguageSwitcherProps {
  className: string;
  activeClassName: string;
}

/** Selettore IT | EN: resta sulla stessa pagina, con query e ancora. */
export default function LanguageSwitcher({ className, activeClassName }: LanguageSwitcherProps) {
  const t = useTranslations('a11y');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (next: Locale) => {
    if (next === locale) return;
    const { search, hash } = window.location;
    router.replace(`${pathname}${search}${hash}`, { locale: next });
  };

  return (
    <div className={className} role="group" aria-label={t('language')}>
      {routing.locales.map((l, i) => (
        <Fragment key={l}>
          {i > 0 && <span aria-hidden="true">|</span>}
          <button
            type="button"
            lang={l}
            className={locale === l ? activeClassName : ''}
            onClick={() => switchLocale(l)}
            aria-pressed={locale === l}
          >
            {l.toUpperCase()}
          </button>
        </Fragment>
      ))}
    </div>
  );
}
