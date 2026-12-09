import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  bold: '\x1b[1m',
};

const domainInput = process.argv[2];

if (!domainInput) {
  console.error(
    `${colors.red}Error: Please provide a domain name.${colors.reset}\nUsage: pnpm create:domain <domain-name>\nExample: pnpm create:domain inventory`
  );
  process.exit(1);
}

const toKebabCase = (str) =>
  str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase();
const toPascalCase = (str) =>
  str.replace(/(?:^\w|[A-Z]|\b\w)/g, (word) => word.toUpperCase()).replace(/[\s_-]+/g, '');
const toCamelCase = (str) => {
  const pascal = toPascalCase(str);
  return pascal.charAt(0).toLowerCase() + pascal.slice(1);
};

const name = toKebabCase(domainInput);
const Pascal = toPascalCase(name);
const camel = toCamelCase(name);
const upper = name.replace(/-/g, '_').toUpperCase();
const title = Pascal.replace(/([a-z])([A-Z])/g, '$1 $2');

const domainDir = path.join(rootDir, 'src', 'domains', name);

if (fs.existsSync(domainDir)) {
  console.error(
    `${colors.red}Error: Domain "${name}" already exists at ${domainDir}${colors.reset}`
  );
  process.exit(1);
}

console.log(
  `${colors.cyan}${colors.bold}Scaffolding domain: ${name} (${Pascal})...${colors.reset}\n`
);

const write = (relative, content) => {
  const target = path.join(domainDir, relative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
};

write(
  'types/index.ts',
  `export interface ${Pascal}Item {
  id: string;
  name: string;
  createdAt: string;
  status: 'active' | 'inactive';
}
`
);

write(
  'constants.ts',
  `export const ${upper}_TEST_IDS = {
  layout: '${name}-layout',
  themeToggle: '${name}-theme-toggle',
  dashboard: '${name}-dashboard',
} as const;
`
);

write(
  `${name}.keys.ts`,
  `import { createQueryKeys } from '@lukemorales/query-key-factory';

// This domain's query keys. They are not merged into \`@/lib/queryKeys\`: a domain never depends on
// another one, and the app registry only holds the keys several domains share.
export const ${camel}Keys = createQueryKeys('${camel}', {
  overview: null,
});
`
);

write(
  'api/index.ts',
  `import type { ApiResponse } from '@workspace/core/types/api';
import { api } from '@/lib/api/client';
import { apiRoute } from '@/lib/api/endpoints';
import type { ${Pascal}Item } from '../types';

export const ${camel}Api = {
  getOverview: async () => {
    const response = await api.get<ApiResponse<${Pascal}Item[]>>(apiRoute('${name}.overview'));
    return response.data;
  },
};
`
);

write(
  `stores/use${Pascal}Store.ts`,
  `import { create } from 'zustand';
import type { ${Pascal}Item } from '../types';

interface ${Pascal}State {
  items: ${Pascal}Item[];
  setItems: (items: ${Pascal}Item[]) => void;
  clear: () => void;
}

// Client state of this domain only. Server data is read with TanStack Query, not copied here.
export const use${Pascal}Store = create<${Pascal}State>((set) => ({
  items: [],
  setItems: (items) => set({ items }),
  clear: () => set({ items: [] }),
}));
`
);

write(
  `layouts/${Pascal}Layout.tsx`,
  `import { Outlet } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useDarkTheme } from '@workspace/core/hooks';
import { Icon } from '@workspace/ui/icon';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Button } from '@workspace/ui/ui/button';
import { ${upper}_TEST_IDS } from '../constants';

export default function ${Pascal}Layout() {
  const { t } = useTranslation();
  const { toggleDark } = useDarkTheme();

  return (
    <div data-test-id={${upper}_TEST_IDS.layout} className="bg-bg-surface flex h-screen w-full overflow-hidden">
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="border-primary-600/35 flex h-16 shrink-0 items-center justify-between border-b px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="bg-primary-600/10 text-primary-600 rounded-lg px-2.5 py-1 text-xs font-bold tracking-wider uppercase">
              {t('${camel}.portal')}
            </span>
            <h1 className="text-text-primary text-base font-semibold">{t('${camel}.workspace')}</h1>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Button
              testId={${upper}_TEST_IDS.themeToggle}
              variant="ghost"
              size="icon"
              aria-label={t('common.toggleTheme')}
              onClick={toggleDark}
            >
              <Icon icon="hugeicons--dark-mode" className="size-5" />
            </Button>
          </div>
        </header>

        <main className="min-h-0 min-w-0 flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
`
);

write(
  `pages/${Pascal}Dashboard.tsx`,
  `import { useTranslation } from 'react-i18next';
import { use${Pascal}Store } from '../stores/use${Pascal}Store';
import { ${upper}_TEST_IDS } from '../constants';

export default function ${Pascal}Dashboard() {
  const { t } = useTranslation();
  const count = use${Pascal}Store((state) => state.items.length);

  const cards = [
    { label: t('${camel}.cards.domain'), value: '${Pascal}' },
    { label: t('${camel}.cards.boundary'), value: t('${camel}.cards.boundaryValue') },
    { label: t('${camel}.cards.chunk'), value: 'domain-${name}' },
  ];

  return (
    <div data-test-id={${upper}_TEST_IDS.dashboard} className="space-y-6">
      <div>
        <h2 className="text-text-primary text-2xl font-bold tracking-tight">
          {t('${camel}.dashboard')}
        </h2>
        <p className="text-text-tertiary text-sm">{t('${camel}.welcome', { count })}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="border-border bg-bg-card rounded-xl border p-5 shadow-xs">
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
`
);

write(
  `${name}.routes.tsx`,
  `import type { RouteObject } from 'react-router';
import { authGuard } from '@/router/guards';
import { page } from '@/router/page';
import { paths } from '@/router/paths';

export const ${camel}Routes: RouteObject[] = [
  {
    path: paths.${camel}.root,
    // Wrapped so the guard is read when a navigation runs (see router/importOrder.spec.ts).
    loader: (args) => authGuard(args, '${name}'),
    lazy: page(() => import('./layouts/${Pascal}Layout')),
    children: [
      {
        index: true,
        lazy: page(() => import('./pages/${Pascal}Dashboard')),
        handle: { title: '${title} Dashboard' },
      },
    ],
  },
];
`
);

write(
  'locales/en.json',
  JSON.stringify(
    {
      portal: `${title} Portal`,
      workspace: `${title} Workspace`,
      dashboard: `${title} Dashboard`,
      welcome: `Welcome to the isolated ${name} domain. Active items: {count}`,
      cards: {
        domain: 'Domain',
        boundary: 'Boundary',
        boundaryValue: 'Guarded route',
        chunk: 'Chunk',
      },
    },
    null,
    2
  ) + '\n'
);
write(
  'locales/ar.json',
  JSON.stringify(
    {
      portal: `بوابة ${title}`,
      workspace: `مساحة عمل ${title}`,
      dashboard: `لوحة ${title}`,
      welcome: `مرحبًا بك في نطاق ${name} المعزول. العناصر النشطة: {count}`,
      cards: {
        domain: 'النطاق',
        boundary: 'الحدود',
        boundaryValue: 'مسار محمي',
        chunk: 'الحزمة',
      },
    },
    null,
    2
  ) + '\n'
);

fs.mkdirSync(path.join(domainDir, 'components'), { recursive: true });
fs.writeFileSync(path.join(domainDir, 'components', '.gitkeep'), '');

console.log(`${colors.green}Domain "${name}" created at src/domains/${name}${colors.reset}
${colors.bold}Structure:${colors.reset}
  src/domains/${name}/
  ├── api/index.ts
  ├── components/
  ├── constants.ts
  ├── layouts/${Pascal}Layout.tsx
  ├── locales/{en,ar}.json      (namespace "${camel}")
  ├── pages/${Pascal}Dashboard.tsx
  ├── stores/use${Pascal}Store.ts
  ├── types/index.ts
  ├── ${name}.keys.ts
  └── ${name}.routes.tsx

${colors.bold}Register it (3 edits):${colors.reset}
  1. ${colors.cyan}src/router/paths.ts${colors.reset}      ${camel}: { root: '/${name}' },
  2. ${colors.cyan}src/router/index.tsx${colors.reset}     import { ${camel}Routes } from '@/domains/${name}/${name}.routes'; and add ...${camel}Routes to domainRoutes
  3. ${colors.cyan}src/lib/api/endpoints.ts${colors.reset} '${name}.overview': { uri: '${name}/overview', method: 'GET' },

${colors.bold}Boundaries:${colors.reset}
  • ${colors.green}Chunk:${colors.reset} Vite bundles the domain's layouts and pages into ${colors.yellow}"domain-${name}"${colors.reset}, loaded only on its routes.
  • ${colors.green}Isolation:${colors.reset} ESLint forbids imports between "${name}" and the other domains.
  • ${colors.green}Locales:${colors.reset} run ${colors.yellow}pnpm locales:types${colors.reset} (or start the dev server) to type the new namespace.
`);
