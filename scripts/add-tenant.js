#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const appsDir = path.resolve(rootDir, 'apps');
const rootPkgPath = path.resolve(rootDir, 'package.json');

// Supported templates & their aliases
const TEMPLATES = {
  'base-template': {
    name: 'base-template',
    label: 'Vite React SPA Dashboard (base-template)',
    aliases: ['base-template', 'base', 'spa', 'vite', 'dashboard'],
  },
  website: {
    name: 'website',
    label: 'Next.js SSR Website (website)',
    aliases: ['website', 'web', 'next', 'nextjs', 'ssr'],
  },
  'domain-driven': {
    name: 'domain-driven',
    label: 'Domain-Driven React SPA (domain-driven)',
    aliases: ['domain-driven', 'domain', 'ddd', 'domain-template'],
  },
};

// Reserved directory and package names that cannot be created as tenants
const RESERVED_NAMES = [
  'base-template',
  'website',
  'domain-driven',
  'core',
  'ui',
  'locales',
  'eslint-config',
  'tsconfig',
];

function printHelp() {
  console.log(`
\x1b[1m\x1b[34mTenant Scaffolding Tool\x1b[0m

\x1b[1mUsage:\x1b[0m
  pnpm run tenant:add <tenant-name> [template] [port]
  pnpm run tenant:add <tenant-name> --template=<website|base-template|domain-driven> [--port=<port>]

\x1b[1mAvailable Templates:\x1b[0m
  • \x1b[33mbase-template\x1b[0m (default) : Vite React SPA dashboard template
  • \x1b[33mwebsite\x1b[0m                 : Next.js SSR/SSG/ISR website template
  • \x1b[33mdomain-driven\x1b[0m           : Domain-driven modular React SPA

\x1b[1mOptions:\x1b[0m
  -t, --template <name>  Template to clone (default: base-template)
  -p, --port <number>    Dev server port for the new tenant
  -h, --help             Show this help message

\x1b[1mExamples:\x1b[0m
  pnpm run tenant:add tenant-c
  pnpm run tenant:add tenant-c website
  pnpm run tenant:add tenant-c domain-driven 3004
  pnpm run tenant:add tenant-c base-template 3003
  pnpm run tenant:add tenant-c --template=domain-driven --port=3005
`);
}

// Parse command line arguments
function parseArgs(args) {
  const parsed = {
    tenantName: null,
    template: null,
    port: null,
    help: false,
  };

  const positionals = [];

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === '--help' || arg === '-h') {
      parsed.help = true;
      return parsed;
    }

    if (arg.startsWith('--template=')) {
      parsed.template = arg.split('=')[1];
    } else if (arg === '--template' || arg === '-t') {
      parsed.template = args[++i];
    } else if (arg.startsWith('--port=')) {
      parsed.port = arg.split('=')[1];
    } else if (arg === '--port' || arg === '-p') {
      parsed.port = args[++i];
    } else if (arg.startsWith('--name=')) {
      parsed.tenantName = arg.split('=')[1];
    } else if (arg === '--name' || arg === '-n') {
      parsed.tenantName = args[++i];
    } else if (!arg.startsWith('-')) {
      positionals.push(arg);
    }
  }

  // Resolve positional arguments if not specified via flags
  if (!parsed.tenantName && positionals.length > 0) {
    parsed.tenantName = positionals[0];
  }
  if (!parsed.template && positionals.length > 1) {
    parsed.template = positionals[1];
  }
  if (!parsed.port && positionals.length > 2) {
    parsed.port = positionals[2];
  }

  return parsed;
}

const args = parseArgs(process.argv.slice(2));

if (args.help) {
  printHelp();
  process.exit(0);
}

if (!args.tenantName) {
  console.error('\x1b[31m%s\x1b[0m', 'Error: Tenant name is required.');
  printHelp();
  process.exit(1);
}

// Normalize tenant name: allow 'tenant-c', '@workspace/tenant-c', or 'apps/tenant-c'
const tenantName = args.tenantName
  .replace(/^@workspace\//, '')
  .replace(/^apps\//, '')
  .trim();

if (!/^[a-z0-9-_]+$/i.test(tenantName)) {
  console.error(
    '\x1b[31m%s\x1b[0m',
    `Error: Invalid tenant name "${tenantName}". Use alphanumeric characters, hyphens, or underscores.`
  );
  process.exit(1);
}

if (RESERVED_NAMES.includes(tenantName.toLowerCase())) {
  console.error(
    '\x1b[31m%s\x1b[0m',
    `Error: "${tenantName}" is a reserved core template/package name and cannot be used as a tenant name.`
  );
  process.exit(1);
}

// Resolve template
let selectedTemplateKey = 'base-template';
if (args.template) {
  const normalizedInput = args.template.trim().toLowerCase();
  const match = Object.entries(TEMPLATES).find(([, config]) =>
    config.aliases.includes(normalizedInput)
  );

  if (!match) {
    console.error(
      '\x1b[31m%s\x1b[0m',
      `Error: Unknown template "${args.template}". Available templates: base-template, website, domain-driven`
    );
    process.exit(1);
  }
  selectedTemplateKey = match[0];
} else {
  console.log(
    `\x1b[36mℹ No template specified. Defaulting to 'base-template' (available: base-template, website, domain-driven).\x1b[0m`
  );
}

const selectedTemplate = TEMPLATES[selectedTemplateKey];
const templateSourceDir = path.resolve(appsDir, selectedTemplate.name);
const targetDir = path.resolve(appsDir, tenantName);

if (!fs.existsSync(templateSourceDir)) {
  console.error(
    '\x1b[31m%s\x1b[0m',
    `Error: Source template not found at apps/${selectedTemplate.name}`
  );
  process.exit(1);
}

if (fs.existsSync(targetDir)) {
  console.error('\x1b[31m%s\x1b[0m', `Error: Tenant folder already exists at apps/${tenantName}`);
  process.exit(1);
}

console.log(
  `\n\x1b[34m▶ Creating new tenant: \x1b[1m${tenantName}\x1b[0m\x1b[34m from template \x1b[1m${selectedTemplate.label}\x1b[0m...`
);

// Filter out build output and dependency artifacts during copy
const filterFunc = (src) => {
  const base = path.basename(src);
  return ![
    'node_modules',
    'dist',
    '.next',
    '.turbo',
    '.DS_Store',
    '.git',
    'tsconfig.tsbuildinfo',
    'next-env.d.ts',
  ].includes(base);
};

try {
  fs.cpSync(templateSourceDir, targetDir, { recursive: true, filter: filterFunc });
  console.log(
    `\x1b[32m✔ Scaffolding copied from apps/${selectedTemplate.name} to apps/${tenantName}\x1b[0m`
  );

  // 1. Update package.json in target tenant
  const targetPkgPath = path.resolve(targetDir, 'package.json');
  if (fs.existsSync(targetPkgPath)) {
    const pkgContent = JSON.parse(fs.readFileSync(targetPkgPath, 'utf8'));
    pkgContent.name = `@workspace/${tenantName}`;
    pkgContent.dependencies = pkgContent.dependencies || {};
    pkgContent.dependencies['@workspace/core'] = 'workspace:*';
    pkgContent.dependencies['@workspace/ui'] = 'workspace:*';
    pkgContent.dependencies['@workspace/locales'] = 'workspace:*';
    fs.writeFileSync(targetPkgPath, JSON.stringify(pkgContent, null, 2) + '\n', 'utf8');
    console.log(`\x1b[32m✔ Updated package.json name to @workspace/${tenantName}\x1b[0m`);
  }

  // 2. Template-specific configurations
  const replaceInFile = (relativePath, replacer) => {
    const filePath = path.resolve(targetDir, relativePath);
    if (!fs.existsSync(filePath)) return false;
    const before = fs.readFileSync(filePath, 'utf8');
    const after = replacer(before);
    if (after !== before) fs.writeFileSync(filePath, after, 'utf8');
    return after !== before;
  };

  if (selectedTemplateKey === 'website') {
    // The brand shown in the header, in both languages.
    for (const locale of ['en', 'ar']) {
      replaceInFile(`src/messages/${locale}/website.json`, (text) =>
        text.replace(/@workspace\/website/g, `@workspace/${tenantName}`)
      );
    }

    // The dev server port: in the package scripts, the API default and .env.example.
    if (args.port) {
      replaceInFile('package.json', (text) => text.replace(/--port \d+/g, `--port ${args.port}`));
      replaceInFile('src/config/env.ts', (text) =>
        text.replace(/process\.env\.PORT \?\? '\d+'/, `process.env.PORT ?? '${args.port}'`)
      );
      for (const envFile of ['.env', '.env.example']) {
        replaceInFile(envFile, (text) => text.replace(/localhost:\d+/g, `localhost:${args.port}`));
      }
      console.log(`\x1b[32m✔ Configured Next.js dev server port to ${args.port}\x1b[0m`);
    }
  } else {
    // Vite apps (base-template, domain-driven): the page title and the dev server port.
    replaceInFile('index.html', (text) =>
      text.replace(/<title>[^<]*<\/title>/, `<title>${tenantName}</title>`)
    );

    if (args.port) {
      if (
        replaceInFile('vite.config.ts', (text) => text.replace(/port:\s*\d+/, `port: ${args.port}`))
      ) {
        console.log(`\x1b[32m✔ Configured Vite dev server port to ${args.port}\x1b[0m`);
      }
    }
  }

  // 3. Update root package.json scripts with dev and build commands for new tenant
  if (fs.existsSync(rootPkgPath)) {
    const rootPkg = JSON.parse(fs.readFileSync(rootPkgPath, 'utf8'));
    rootPkg.scripts = rootPkg.scripts || {};
    rootPkg.scripts[`dev:${tenantName}`] = `pnpm --filter @workspace/${tenantName} dev`;
    rootPkg.scripts[`build:${tenantName}`] = `pnpm --filter @workspace/${tenantName} build`;
    fs.writeFileSync(rootPkgPath, JSON.stringify(rootPkg, null, 2) + '\n', 'utf8');
    console.log(
      `\x1b[32m✔ Added dev:${tenantName} and build:${tenantName} to root package.json\x1b[0m`
    );
  }

  // 4. Run pnpm install to link dependencies in workspace
  console.log('\n\x1b[34m▶ Running pnpm install to register new workspace package...\x1b[0m');
  execSync('pnpm install', { cwd: rootDir, stdio: 'inherit' });

  console.log('\n\x1b[32m%s\x1b[0m', `✨ Successfully created tenant: ${tenantName}!`);
  console.log(`Template: \x1b[33m${selectedTemplate.label}\x1b[0m`);
  console.log('\nYou can now run:');
  console.log(`  \x1b[33mpnpm run dev:${tenantName}\x1b[0m`);
  console.log(`  \x1b[33mpnpm run build:${tenantName}\x1b[0m\n`);
} catch (error) {
  console.error('\x1b[31m%s\x1b[0m', `Failed to create tenant: ${error.message}`);
  if (fs.existsSync(targetDir)) {
    fs.rmSync(targetDir, { recursive: true, force: true });
  }
  process.exit(1);
}
