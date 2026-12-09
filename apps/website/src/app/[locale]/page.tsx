import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Button, CopyText, PageWrapper, StatusBadge } from '@/components/ui';
import { Link } from '@/i18n/navigation';
import { paths } from '@/lib/paths';

// SSR: rendered on every request.
export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('website.hero');
  return { title: t('title'), description: t('subtitle') };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('website');

  // Data a page fetches on the server ends up in the HTML crawlers read.
  const stats = [
    { label: t('stats.packages'), value: '3' },
    { label: t('stats.apps'), value: '3' },
    { label: t('stats.ssr'), value: '100/100' },
    { label: t('stats.types'), value: t('stats.typesValue') },
  ];

  const features = ['ssr', 'hydration', 'permissions'] as const;

  return (
    <div className="space-y-12">
      <section className="mx-auto max-w-4xl space-y-6 px-4 py-12 text-center">
        <span data-test-id="badge-hero">
          <StatusBadge variant="primary">{t('hero.badge')}</StatusBadge>
        </span>

        <h1 className="text-text-default text-4xl font-extrabold tracking-tight sm:text-5xl">
          {t('hero.title')}
        </h1>
        <p className="text-text-caption mx-auto max-w-2xl text-lg">{t('hero.subtitle')}</p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link href={paths.dashboard}>
            <Button testId="btn-hero-dashboard" size="lg">
              {t('hero.ctaDashboard')}
            </Button>
          </Link>
          <Link href={paths.ssgExample}>
            <Button testId="btn-hero-ssg" outline size="lg">
              SSG
            </Button>
          </Link>
        </div>

        <div className="flex items-center justify-center gap-2 pt-4">
          <span className="text-text-disabled text-xs">{t('hero.cloneLabel')}</span>
          <CopyText text="git clone https://github.com/example/monorepo.git" />
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="border-border-base bg-bg-surface space-y-2 rounded-xl border p-6 text-center"
          >
            <div className="text-text-primary text-3xl font-bold">{stat.value}</div>
            <div className="text-text-caption text-xs font-medium">{stat.label}</div>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <div className="space-y-2 text-center">
          <h2 className="text-text-default text-2xl font-bold">{t('features.title')}</h2>
          <p className="text-text-caption text-sm">{t('features.subtitle')}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <PageWrapper key={feature}>
              <h2 className="text-text-default text-xl font-medium">
                {t(`features.${feature}.title`)}
              </h2>
              <p className="text-text-caption text-sm leading-relaxed">
                {t(`features.${feature}.description`)}
              </p>
            </PageWrapper>
          ))}
        </div>
      </section>
    </div>
  );
}
