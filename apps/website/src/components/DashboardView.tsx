'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { Button } from '@workspace/ui/ui/button';
import { PageWrapper } from '@workspace/ui/PageWrapper';
import { StatusBadge } from '@workspace/ui/StatusBadge';
import { Tabs } from '@workspace/ui/Tabs';
import { richText } from '@/lib/rich';
import { userQueryOptions } from '@/lib/userQuery';
import type { Permission } from '@/lib/permissions';

type TabValue = 'overview' | 'activity' | 'permissions';

export function DashboardView({ permissions }: { permissions: Permission[] }) {
  const t = useTranslations('website.dashboard');
  const [activeUserId, setActiveUserId] = useState(1);
  const [tab, setTab] = useState<TabValue>('overview');

  // The first user was prefetched on the server: no request on load.
  const { data: user, isLoading, isFetching, refetch } = useQuery(userQueryOptions(activeUserId));

  const tabs = [
    { name: t('tabs.profile'), value: 'overview' },
    { name: t('tabs.activity'), value: 'activity' },
    { name: t('tabs.permissions'), value: 'permissions' },
  ];

  const status = isFetching ? t('refetching') : isLoading ? t('loading') : t('hydrated');

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-text-default text-2xl font-bold">{t('title')}</h1>
          <p className="text-text-caption text-sm">{t('subtitle')}</p>
        </div>

        <div className="flex items-center gap-2">
          <span data-test-id="badge-query-status">
            <StatusBadge variant={isLoading ? 'warning' : 'success'}>{status}</StatusBadge>
          </span>
          <Button
            testId="btn-refetch"
            size="sm"
            loading={isFetching}
            onClick={() => void refetch()}
          >
            {t('refetch')}
          </Button>
        </div>
      </div>

      <Tabs tabs={tabs} value={tab} onValueChange={(value) => setTab(value as TabValue)} />

      {tab === 'overview' && (
        <div className="grid gap-6 md:grid-cols-2">
          <PageWrapper>
            <h2 className="text-text-default text-xl font-medium">{t('resultTitle')}</h2>
            <div className="space-y-4">
              <div className="border-border-base bg-bg-default space-y-3 rounded-lg border p-4">
                <div className="text-text-disabled flex items-center justify-between text-xs font-semibold uppercase">
                  <span>{t('field')}</span>
                  <span>{t('value')}</span>
                </div>
                {(
                  [
                    ['id', t('id'), user?.id],
                    ['name', t('name'), user?.name],
                    ['email', t('email'), user?.email],
                  ] as const
                ).map(([key, label, value]) => (
                  <div
                    key={key}
                    className="border-border-base/50 flex items-center justify-between border-t pt-2 text-sm"
                  >
                    <span className="text-text-caption">{label}:</span>
                    <span data-test-id={`user-${key}`} className="font-mono font-medium">
                      {value ?? '...'}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                {[1, 2, 3].map((id) => (
                  <Button
                    key={id}
                    testId={`btn-user-${id}`}
                    outline
                    size="sm"
                    onClick={() => setActiveUserId(id)}
                  >
                    {t('user', { id })}
                  </Button>
                ))}
              </div>
            </div>
          </PageWrapper>

          <PageWrapper>
            <h2 className="text-text-default text-xl font-medium">{t('howTitle')}</h2>
            <ol className="text-text-caption list-inside list-decimal space-y-3 text-sm leading-relaxed">
              <li>{t.rich('how.factory', richText)}</li>
              <li>{t.rich('how.client', richText)}</li>
              <li>{t.rich('how.dehydration', richText)}</li>
              <li>{t.rich('how.hydration', richText)}</li>
            </ol>
          </PageWrapper>
        </div>
      )}

      {tab === 'activity' && (
        <PageWrapper>
          <h2 className="text-text-default text-xl font-medium">{t('activityTitle')}</h2>
          <p className="text-text-caption text-sm">{t('activityText')}</p>
        </PageWrapper>
      )}

      {tab === 'permissions' && (
        <PageWrapper>
          <h2 className="text-text-default text-xl font-medium">{t('permissionsTitle')}</h2>
          <div className="space-y-3 text-sm">
            <p className="text-text-caption">{t.rich('permissionsText', richText)}</p>
            <pre className="bg-bg-default rounded p-3 font-mono text-xs" dir="ltr">
              {JSON.stringify(permissions, null, 2)}
            </pre>
          </div>
        </PageWrapper>
      )}
    </div>
  );
}
