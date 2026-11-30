'use client';

import { openCookiePreferences } from '@/lib/cookieConsent';
import { useTranslations } from 'next-intl';

export default function CookiePreferencesLink({ className }: { className?: string }) {
  const t = useTranslations();

  return (
    <button type="button" className={className} onClick={openCookiePreferences}>{t('cookieBanner.manage')}</button>
  );
}
