import { Outlet } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useDarkTheme } from '@workspace/core/hooks';
import { Icon } from '@workspace/ui/icon';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Button } from '@workspace/ui/ui/button';
import { SUPPLIER_TEST_IDS } from '../constants';

export default function SupplierLayout() {
  const { t } = useTranslation();
  const { toggleDark } = useDarkTheme();

  return (
    <div
      data-test-id={SUPPLIER_TEST_IDS.layout}
      className="bg-bg-surface flex h-screen w-full overflow-hidden"
    >
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="border-primary-600/35 flex h-16 shrink-0 items-center justify-between border-b px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="bg-primary-600/10 text-primary-600 rounded-lg px-2.5 py-1 text-xs font-bold tracking-wider uppercase">
              {t('supplier.portal')}
            </span>
            <h1 className="text-text-primary text-base font-semibold">{t('supplier.workspace')}</h1>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Button
              testId={SUPPLIER_TEST_IDS.themeToggle}
              variant="ghost"
              size="icon"
              aria-label={t('common.toggleTheme')}
              onClick={toggleDark}
            >
              <Icon icon="hugeicons--dark-mode" className="size-5" />
            </Button>
          </div>
        </header>

        <main className="min-h-0 min-w-0 flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
