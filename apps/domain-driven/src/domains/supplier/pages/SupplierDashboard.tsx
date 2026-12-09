import { useTranslation } from 'react-i18next';
import { useSupplierStore } from '../stores/useSupplierStore';
import { SUPPLIER_TEST_IDS } from '../constants';

export default function SupplierDashboard() {
  const { t } = useTranslation();
  const count = useSupplierStore((state) => state.items.length);

  const cards = [
    { label: t('supplier.cards.domain'), value: 'Supplier' },
    { label: t('supplier.cards.boundary'), value: t('supplier.cards.boundaryValue') },
    { label: t('supplier.cards.chunk'), value: 'domain-supplier' },
  ];

  return (
    <div data-test-id={SUPPLIER_TEST_IDS.dashboard} className="space-y-6">
      <div>
        <h2 className="text-text-primary text-2xl font-bold tracking-tight">
          {t('supplier.dashboard')}
        </h2>
        <p className="text-text-tertiary text-sm">{t('supplier.welcome', { count })}</p>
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
