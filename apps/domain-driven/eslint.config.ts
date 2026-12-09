import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import workspaceConfig from '@workspace/eslint-config';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const domainsDir = path.resolve(currentDir, 'src/domains');

const domains: string[] = fs.existsSync(domainsDir)
  ? fs
      .readdirSync(domainsDir, { withFileTypes: true })
      .filter((entry: fs.Dirent) => entry.isDirectory())
      .map((entry: fs.Dirent) => entry.name)
  : [];

// Architecture boundary: a domain never imports a sibling domain.
const domainIsolationConfigs = domains.map((domain: string) => {
  const otherDomains = domains.filter((other: string) => other !== domain);
  return {
    files: [`src/domains/${domain}/**/*.{ts,tsx}`],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: otherDomains.flatMap((other: string) => [
                `@/domains/${other}/**`,
                `@/domains/${other}`,
                `../${other}/**`,
                `../../${other}/**`,
                `../../../${other}/**`,
              ]),
              message: `Domain '${domain}' is strictly isolated and cannot import from sibling domain(s): ${otherDomains.join(', ')}.`,
            },
          ],
        },
      ],
    },
  };
});

export default [...workspaceConfig, ...domainIsolationConfigs];
