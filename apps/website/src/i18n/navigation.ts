import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

// Locale-aware `Link`, `redirect`, `usePathname` and `useRouter`: use these, not `next/navigation`.
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
