import workspaceConfig from '@workspace/eslint-config';

export default [
  ...workspaceConfig,
  {
    // Next.js pages and layouts export `metadata`, `dynamic`, `revalidate` next to the component.
    files: ['src/app/**/*.{ts,tsx}'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
];
