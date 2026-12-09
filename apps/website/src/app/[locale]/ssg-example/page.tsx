import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageWrapper, StatusBadge } from '@/components/ui';
import { richText } from '@/lib/rich';

// SSG: rendered once, at build time.
export const dynamic = 'force-static';

// The time the page was built. It never changes until the next build.
const generatedAt = new Date().toISOString();

export default async function SsgExamplePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('website.ssg');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-text-default text-2xl font-bold">{t('title')}</h1>
          <p className="text-text-caption text-sm">{t.rich('config', richText)}</p>
        </div>
        <span data-test-id="badge-ssg">
          <StatusBadge variant="success">{t('badge')}</StatusBadge>
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <PageWrapper>
          <h2 className="text-text-default text-xl font-medium">{t('snapshotTitle')}</h2>
          <div className="border-border-base bg-bg-default space-y-2 rounded-lg border p-4">
            <div className="text-text-caption text-xs font-semibold uppercase">
              {t('generatedAt')}
            </div>
            <div
              data-test-id="ssg-generated-at"
              className="text-text-primary font-mono text-sm font-bold"
            >
              {generatedAt}
            </div>
            <p className="text-text-disabled text-xs">{t('note')}</p>
          </div>
        </PageWrapper>

        <PageWrapper>
          <h2 className="text-text-default text-xl font-medium">{t('whenTitle')}</h2>
          <ul className="text-text-caption list-inside list-disc space-y-2 text-sm">
            <li>{t.rich('advantages.prerendered', richText)}</li>
            <li>{t.rich('advantages.noServer', richText)}</li>
            <li>{t.rich('advantages.speed', richText)}</li>
          </ul>
        </PageWrapper>
      </div>
    </div>
  );
}
