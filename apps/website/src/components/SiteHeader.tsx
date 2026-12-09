'use client';

import { useTranslations } from 'next-intl';
import { useDarkTheme } from '@workspace/core/hooks';
import { cn } from '@workspace/core/utils';
import { Icon } from '@workspace/ui/icon';
import { Button } from '@workspace/ui/ui/button';
import { Link, usePathname } from '@/i18n/navigation';
import { paths } from '@/lib/paths';
import { LocaleSwitcher } from './LocaleSwitcher';

const links = [
  { href: paths.home, label: 'home' },
  { href: paths.dashboard, label: 'tanstackQuery' },
  { href: paths.tableExample, label: 'tableExample' },
  { href: paths.ssgExample, label: 'ssgExample' },
  { href: paths.isrExample, label: 'isrExample' },
] as const;

export function SiteHeader() {
  const t = useTranslations();
  const pathname = usePathname();
  const { toggleDark } = useDarkTheme();

  return (
    <header className="border-border-base bg-bg-surface/80 sticky top-0 z-50 border-b px-6 py-4 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link
            href={paths.home}
            dir="ltr"
            className="text-text-primary text-xl font-bold tracking-tight hover:opacity-90"
          >
            {t('website.siteName')}
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'hover:text-text-primary text-text-caption transition-colors',
                  pathname === href && 'text-text-primary font-bold'
                )}
              >
                {t(`nav.${label}`)}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <Button
            testId="theme-toggle"
            variant="ghost"
            size="icon"
            aria-label={t('common.toggleTheme')}
            onClick={toggleDark}
          >
            <Icon icon="hugeicons--dark-mode" className="size-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}
