'use client';

import { useEffect, type ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { useLocale, useTranslations } from 'next-intl';
import { setupYupLocale } from '@workspace/core/lib/yup';
import { setFormatDefaults } from '@workspace/core/utils/format';
import { setToastLabels, type ToastVariant } from '@workspace/core/utils/toast';
import { Toaster } from '@workspace/ui/ui/sonner';
import { getQueryClient } from '@/lib/queryClient';
// Creates the API client and registers it for `@workspace/core`.
import '@/lib/api';

type Translate = (key: string, values?: Record<string, unknown>) => string;

export function Providers({ children }: { children: ReactNode }) {
  const t = useTranslations() as unknown as Translate;
  const locale = useLocale();
  const queryClient = getQueryClient();

  // What the shared packages show by themselves follows the language: yup errors, formatters
  // and the default toast titles.
  useEffect(() => {
    setupYupLocale(t);
    setFormatDefaults({ locale: () => locale });
    setToastLabels(() => {
      const label = (variant: ToastVariant) => ({
        title: t(`common.toast.${variant}Title`),
        body: t(`common.toast.${variant}Body`),
      });
      return {
        info: label('info'),
        success: label('success'),
        warn: label('warn'),
        error: label('error'),
      };
    });
  }, [t, locale]);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster />
    </QueryClientProvider>
  );
}
