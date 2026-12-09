import type { ReactNode } from 'react';
import './globals.css';

// The `<html>` and `<body>` tags are in `[locale]/layout.tsx`: they carry the language and direction.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
