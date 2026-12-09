import { useTranslation } from 'react-i18next';
import type { LocaleCode } from '@workspace/locales';
import { LanguageSwitcher as LanguageMenu } from '@workspace/ui/LanguageSwitcher';

/** The shared language menu, wired to this app's i18next instance. */
export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  return (
    <LanguageMenu
      value={i18n.language}
      onValueChange={(locale: LocaleCode) => void i18n.changeLanguage(locale)}
    />
  );
}
