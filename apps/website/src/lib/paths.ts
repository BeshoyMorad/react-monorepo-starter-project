// Every page of the site, by name. `Link` and `redirect` from `@/i18n/navigation` add the locale.
export const paths = {
  home: '/',
  dashboard: '/dashboard',
  tableExample: '/table-example',
  ssgExample: '/ssg-example',
  isrExample: '/isr-example',
  errors: {
    accessDenied: '/access-denied',
  },
} as const;
