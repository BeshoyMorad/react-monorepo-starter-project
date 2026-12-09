import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  // The workspace packages ship TypeScript source: Next compiles them with the app.
  transpilePackages: ['@workspace/ui', '@workspace/core', '@workspace/locales'],
};

export default withNextIntl(nextConfig);
