import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { TableExample } from '@/components/TableExample';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('website.table');
  return { title: t('title'), description: t('subtitle') };
}

export default async function TableExamplePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <TableExample />;
}
