'use client';

import { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import type { TableLabels } from '@workspace/ui/data-table/labels';

/** The table text in the current language, from the shared `common` messages. */
export function useTableLabels(): TableLabels {
  const t = useTranslations('common');

  return useMemo<TableLabels>(
    () => ({
      noResultsTitle: t('noResultsTitle'),
      noSearchResults: t('noSearchResults'),
      noFilterResults: t('noFilterResults'),
      previous: t('previous'),
      next: t('next'),
      rowsPerPage: t('rowsPerPage'),
      errorTitle: t('loadFailedTitle'),
      errorDescription: t('loadFailedDescription'),
      retry: t('retry'),
      firstPage: t('firstPage'),
      previousPage: t('previousPage'),
      nextPage: t('nextPage'),
      lastPage: t('lastPage'),
      // Kept as a template: the table fills in the number for each button.
      page: 'Page {page}',
    }),
    [t]
  );
}
