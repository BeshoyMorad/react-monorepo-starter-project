import { cn } from '@workspace/core/utils';
import { FALLBACK_LOCALE, SUPPORTED_LOCALES, type LocaleCode } from '@workspace/locales';
import { Button } from '@workspace/ui/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@workspace/ui/ui/dropdown-menu';

const supportedLocales = Object.values(SUPPORTED_LOCALES);

export interface LanguageSwitcherProps {
  /** The active locale. */
  value: string;
  onValueChange: (locale: LocaleCode) => void;
}

/**
 * The language menu. It knows no i18n library: the app passes the active locale and switches it
 * (i18next, next-intl...). Apps wrap it once, see `LanguageSwitcher` in each app's `components`.
 */
export function LanguageSwitcher({ value, onValueChange }: LanguageSwitcherProps) {
  const current = SUPPORTED_LOCALES[value as LocaleCode] ?? SUPPORTED_LOCALES[FALLBACK_LOCALE];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button outline size="sm" testId="language-switcher-trigger">
          <span className="text-base leading-none">{current.flag}</span>
          <span>{current.nativeLabel}</span>
          <span className="text-text-disabled text-xs uppercase">({current.direction})</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-44 p-1">
        {supportedLocales.map((meta) => (
          <DropdownMenuItem
            key={meta.code}
            testId={`locale-option-${meta.code}`}
            className={cn(
              'hover:bg-surface-secondary flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-sm transition-colors',
              meta.code === current.code && 'bg-surface-secondary/60 font-semibold'
            )}
            onSelect={() => onValueChange(meta.code)}
          >
            <div className="flex items-center gap-2.5">
              <span className="text-base leading-none">{meta.flag}</span>
              <div className="flex flex-col">
                <span className="text-text-primary">{meta.nativeLabel}</span>
                <span className="text-text-disabled text-xs">{meta.label}</span>
              </div>
            </div>

            {meta.code === current.code && <span className="bg-primary-600 size-2 rounded-full" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
