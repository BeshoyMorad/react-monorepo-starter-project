import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ErrorPage } from '@/components/ErrorPage';
import { paths } from '@/lib/paths';

export default async function AccessDeniedPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('website.accessDenied');

  return (
    <ErrorPage
      icon="hugeicons--unavailable"
      title={t('title')}
      description={t('description')}
      actionLabel={t('action')}
      href={paths.home}
    />
  );
}
