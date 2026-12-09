import { commonAr, commonEn, mergeLocaleMessages, type LocaleCode } from '@workspace/locales';
import enNav from '@/messages/en/nav.json';
import enWebsite from '@/messages/en/website.json';
import arNav from '@/messages/ar/nav.json';
import arWebsite from '@/messages/ar/website.json';

// The shared messages (`packages/locales`) with this site's namespaces on top.
const messages = {
  en: mergeLocaleMessages(commonEn, { nav: enNav, website: enWebsite }) as unknown as Messages,
  ar: mergeLocaleMessages(commonAr, { nav: arNav, website: arWebsite }) as unknown as Messages,
};

export const loadMessages = (locale: LocaleCode) => messages[locale];

/** The shape of every message: the shared ones, with this site's `nav` additions and `website`. */
export type Messages = Omit<typeof commonEn, 'nav'> & {
  nav: typeof commonEn.nav & typeof enNav;
  website: typeof enWebsite;
};
