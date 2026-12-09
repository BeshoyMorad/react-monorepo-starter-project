import { getTranslations } from 'next-intl/server';
import { ErrorPage } from '@/components/ErrorPage';
import { paths } from '@/lib/paths';

export default async function NotFound() {
  const t = await getTranslations('website.notFound');

  return (
    <ErrorPage
      title={t('title')}
      description={t('description')}
      actionLabel={t('action')}
      href={paths.home}
    />
  );
}
