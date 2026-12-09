import { mergeLocaleMessages, type LocaleCode } from '@workspace/locales';

import type { MessageSchema } from './messages.generated';

export type { MessageSchema };

type LocaleJsonModule = Record<string, unknown>;

// App-level namespaces: `locales/<locale>/<namespace>.json`.
const appLoaders = import.meta.glob<LocaleJsonModule>('./*/*.json', { import: 'default' });

// Each domain owns its text: `domains/<domain>/locales/<locale>.json` is the `<domain>` namespace.
const domainLoaders = import.meta.glob<LocaleJsonModule>('../domains/*/locales/*.json', {
  import: 'default',
});

/** Shared messages live in `packages/locales`; each locale is fetched only when it is needed. */
const sharedLocaleLoaders: Record<LocaleCode, () => Promise<LocaleJsonModule>> = {
  en: () => import('@workspace/locales/common/en.json').then((module) => module.default),
  ar: () => import('@workspace/locales/common/ar.json').then((module) => module.default),
};

const toCamelCase = (value: string) =>
  value.replace(/-(\w)/g, (_, char: string) => char.toUpperCase());

function namespaceOf(path: string, locale: LocaleCode): string | null {
  const app = path.match(/^\.\/([^/]+)\/([^/]+)\.json$/);
  if (app) return app[1] === locale ? (app[2] ?? null) : null;

  const domain = path.match(/^\.\.\/domains\/([^/]+)\/locales\/([^/]+)\.json$/);
  if (domain) return domain[2] === locale ? toCamelCase(domain[1] ?? '') : null;

  throw new Error(`[i18n] Unexpected locale file path: ${path}`);
}

export async function loadLocaleFileMessages(locale: LocaleCode): Promise<MessageSchema> {
  const matched = Object.entries({ ...appLoaders, ...domainLoaders })
    .map(([path, loader]) => [namespaceOf(path, locale), loader] as const)
    .filter((entry): entry is readonly [string, () => Promise<LocaleJsonModule>] => !!entry[0]);

  const [shared, ...appEntries] = await Promise.all([
    sharedLocaleLoaders[locale](),
    ...matched.map(async ([namespace, loader]) => [namespace, await loader()] as const),
  ]);

  const appMessages = Object.fromEntries(appEntries as (readonly [string, LocaleJsonModule])[]);

  return mergeLocaleMessages(shared, appMessages) as unknown as MessageSchema;
}
