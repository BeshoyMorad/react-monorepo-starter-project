'use client';

import type { ColumnDef } from '@tanstack/react-table';
import { useTranslations } from 'next-intl';
import { useDataTable, type TableParams } from '@workspace/core/hooks';
import { Field } from '@workspace/ui/form';
import { Table } from '@workspace/ui/data-table';
import { PageWrapper } from '@workspace/ui/PageWrapper';
import { StatusBadge } from '@workspace/ui/StatusBadge';
import { Button } from '@workspace/ui/ui/button';
import {
  getMockWebsiteUsers,
  type WebsiteMockUser,
  type WebsiteUserFilters,
} from '@/data/mockUsers';
import { useTableLabels } from '@/lib/useTableLabels';

const roles = ['all', 'Admin', 'Manager', 'User'] as const;

export function TableExample() {
  const t = useTranslations('website.table');
  const labels = useTableLabels();

  const columns: ColumnDef<WebsiteMockUser, unknown>[] = (
    ['id', 'name', 'email', 'role', 'status'] as const
  ).map((key) => ({ accessorKey: key, header: t(`columns.${key}`) }));

  const roleOptions = roles.map((role) => ({
    label: role === 'all' ? t('allRoles') : role,
    value: role,
  }));

  const table = useDataTable<WebsiteMockUser, WebsiteUserFilters>({
    queryKey: ['website-demo-table'],
    endpoint: '/mock-users',
    paginationType: 'offset',
    limit: 5,
    queryOptions: {
      queryFn: ({ queryKey }: { queryKey: unknown[] }) =>
        getMockWebsiteUsers(queryKey.at(-1) as TableParams),
    },
  });

  const total = table.pagination && 'total' in table.pagination ? table.pagination.total : 0;
  const hasFilters = Boolean(table.search) || (table.filters.role && table.filters.role !== 'all');

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-text-default text-2xl font-bold">{t('title')}</h1>
          <p className="text-text-caption text-sm">{t('subtitle')}</p>
        </div>

        <div className="flex items-center gap-2">
          <span data-test-id="badge-table-status">
            <StatusBadge variant={table.isLoading ? 'warning' : 'success'}>
              {table.isLoading ? t('loading') : t('synced')}
            </StatusBadge>
          </span>
          <Button
            testId="btn-refresh-table"
            size="sm"
            outline
            loading={table.isLoading}
            onClick={() => void table.refetch()}
          >
            {t('refresh')}
          </Button>
        </div>
      </div>

      <PageWrapper>
        <h2 className="text-text-default text-xl font-medium">{t('cardTitle')}</h2>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
            <div className="w-full sm:w-72">
              <Field.Text
                testId="table-search-input"
                value={table.search}
                onValueChange={(value) => table.setSearch(String(value ?? ''))}
                placeholder={t('search')}
              />
            </div>

            <div className="w-full sm:w-44">
              <Field.Select<{ label: string; value: string }, string>
                testId="table-role-select"
                value={table.filters.role}
                onValueChange={(role) => table.setFilters({ role })}
                options={roleOptions}
                optionLabel="label"
                optionValue="value"
                placeholder={t('role')}
              />
            </div>

            {hasFilters && (
              <Button
                testId="btn-clear-table-filters"
                variant="ghost"
                size="sm"
                onClick={() => {
                  table.setSearch('');
                  table.clearFilters();
                }}
              >
                {t('clear')}
              </Button>
            )}
          </div>

          <div className="text-text-disabled text-xs">{t('total', { count: total ?? 0 })}</div>
        </div>

        <Table<WebsiteMockUser>
          labels={labels}
          columns={columns}
          data={table.data}
          pagination={table.pagination}
          loading={table.isLoading}
          isSearchEmpty={table.isSearchEmpty}
          isFilteredEmpty={table.isFilteredEmpty}
          limitOptions={[5, 10, 15]}
          onNext={table.goToNext}
          onPrev={table.goToPrev}
          onPageChange={table.goToPage}
          onLimitChange={table.changeLimit}
          onSort={table.sort}
        />
      </PageWrapper>
    </div>
  );
}
