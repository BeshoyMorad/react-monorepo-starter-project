import { useTranslation } from 'react-i18next';
import { useAdminStore } from '../stores/useAdminStore';
import { ADMIN_TEST_IDS } from '../constants';

export default function AdminDashboard() {
  const { t } = useTranslation();
  const count = useAdminStore((state) => state.items.length);

  const cards = [
    { label: t('admin.cards.domain'), value: 'Admin' },
    { label: t('admin.cards.boundary'), value: t('admin.cards.boundaryValue') },
    { label: t('admin.cards.chunk'), value: 'domain-admin' },
  ];

  return (
    <div data-test-id={ADMIN_TEST_IDS.dashboard} className="space-y-6">
      <div>
        <h2 className="text-text-primary text-2xl font-bold tracking-tight">
          {t('admin.dashboard')}
        </h2>
        <p className="text-text-tertiary text-sm">{t('admin.welcome', { count })}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.label}
            className="border-border bg-bg-card rounded-xl border p-5 shadow-xs"
          >
            <h3 className="text-text-tertiary text-xs font-semibold tracking-wider uppercase">
              {card.label}
            </h3>
            <p className="text-text-primary mt-2 text-xl font-bold">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
