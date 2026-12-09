'use client';

import { useTranslations } from 'next-intl';
import { ErrorPage } from '@/components/ErrorPage';

export default function ErrorBoundary({ reset }: { error: Error; reset: () => void }) {
  const t = useTranslations('website.error');

  return (
    <ErrorPage
      title={t('title')}
      description={t('description')}
      actionLabel={t('action')}
      onAction={reset}
    />
  );
}
