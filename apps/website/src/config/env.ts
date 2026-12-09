// `NEXT_PUBLIC_*` variables are written out in full so Next.js can inline them into the browser
// bundle. The default points at this site's own demo API (`src/app/api`).
const port = process.env.PORT ?? '3005';

export const config = {
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? `http://localhost:${port}/api`,
} as const;
