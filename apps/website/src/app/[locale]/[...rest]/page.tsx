import { notFound } from 'next/navigation';

// Any URL no page matches renders `not-found.tsx` inside the locale layout (header and language).
export default function CatchAll() {
  notFound();
}
