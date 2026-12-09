import type { ReactNode } from 'react';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { SUPPORTED_LOCALES } from '@workspace/locales/config';
import { Providers } from '@/components/Providers';
import { SiteHeader } from '@/components/SiteHeader';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Lets pages under this layout be rendered statically.
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    // The theme script sets `data-theme` before the page paints, so React must not warn about it.
    <html lang={locale} dir={SUPPORTED_LOCALES[locale].direction} suppressHydrationWarning>
      <body className="bg-bg-surface text-text-default flex min-h-screen flex-col font-sans">
        <Script src="/theme-init.js" strategy="beforeInteractive" />
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <SiteHeader />
            <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-8">{children}</main>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
