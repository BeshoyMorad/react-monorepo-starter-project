import { defineRouting } from 'next-intl/routing';
import { DEFAULT_LOCALE, SUPPORTED_LOCALE_CODES } from '@workspace/locales/config';

export const routing = defineRouting({
  locales: SUPPORTED_LOCALE_CODES,
  defaultLocale: DEFAULT_LOCALE,
  // `/` is English, `/ar` is Arabic.
  localePrefix: 'as-needed',
  localeDetection: false,
});
