'use client';

import { useLocale } from 'next-intl';
import { LanguageSwitcher } from '@workspace/ui/LanguageSwitcher';
import { getPathname, usePathname } from '@/i18n/navigation';

/**
 * The shared language menu, wired to next-intl: it opens the same page in the other language.
 * It is a full navigation, not `router.replace`: the browser then lands on the canonical URL
 * (`/page` for English, `/ar/page` for Arabic) whichever language it comes from.
 */
export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <LanguageSwitcher
      value={locale}
      onValueChange={(next) => {
        window.location.assign(
          getPathname({ href: pathname, locale: next }) + window.location.search
        );
      }}
    />
  );
}
