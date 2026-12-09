import type { Metadata } from 'next';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { can } from '@workspace/core/utils/permissions';
import { DashboardView } from '@/components/DashboardView';
import { redirect } from '@/i18n/navigation';
import { paths } from '@/lib/paths';
import { getQueryClient } from '@/lib/queryClient';
import { getSession } from '@/lib/session';
import { userQueryOptions } from '@/lib/userQuery';

// SSR: it reads the session cookie, and it prefetches data for the request.
export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('website.dashboard');
  return { title: t('title'), description: t('subtitle') };
}

export default async function DashboardPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  // The guard runs on the server, before anything is rendered.
  const { permissions } = await getSession();
  if (!can(permissions, 'admin.list')) {
    return redirect({ href: paths.errors.accessDenied, locale });
  }

  // Prefetched here, dehydrated into the HTML, and read by `DashboardView` without a request.
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery(userQueryOptions(1));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DashboardView permissions={permissions} />
    </HydrationBoundary>
  );
}
