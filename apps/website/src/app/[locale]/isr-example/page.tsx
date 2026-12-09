import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageWrapper, StatusBadge } from '@/components/ui';
import { richText } from '@/lib/rich';

// ISR: served from the cache, rebuilt in the background once the page is 60 seconds old.
export const revalidate = 60;

/** What the page shows. Different on every rebuild of the page, so the cache is easy to see. */
async function getCacheInfo() {
  return {
    serverTimestamp: new Date().toISOString(),
    seed: Math.floor(Math.random() * 1_000_000),
  };
}

export default async function IsrExamplePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('website.isr');

  const { serverTimestamp, seed } = await getCacheInfo();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-text-default text-2xl font-bold">{t('title')}</h1>
          <p className="text-text-caption text-sm">{t.rich('config', richText)}</p>
        </div>
        <span data-test-id="badge-isr">
          <StatusBadge variant="warning">{t('badge')}</StatusBadge>
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <PageWrapper>
          <h2 className="text-text-default text-xl font-medium">{t('cacheTitle')}</h2>
          <div className="space-y-4">
            <div className="border-border-base bg-bg-default space-y-2 rounded-lg border p-4">
              <div className="text-text-caption text-xs font-semibold uppercase">
                {t('timestamp')}
              </div>
              <div
                data-test-id="isr-timestamp"
                className="text-text-primary font-mono text-sm font-bold"
              >
                {serverTimestamp}
              </div>
              <div className="text-text-disabled text-xs">
                {t('seed')}: <span className="font-mono font-medium">{seed}</span>
              </div>
            </div>
            <p className="text-text-caption text-xs">{t('note')}</p>
          </div>
        </PageWrapper>

        <PageWrapper>
          <h2 className="text-text-default text-xl font-medium">{t('differsTitle')}</h2>
          <div className="text-text-caption space-y-3 text-sm leading-relaxed">
            <p>{t('ssr')}</p>
            <p>{t('ssg')}</p>
            <p>{t('isrText')}</p>
          </div>
        </PageWrapper>
      </div>
    </div>
  );
}
