'use client';

import { TEST_IDS } from '@workspace/core/constants/testIds';
import { ErrorPlaceholder } from '@workspace/ui/placeholders';
import { Button } from '@workspace/ui/ui/button';
import { Link } from '@/i18n/navigation';

interface ErrorPageProps {
  title: string;
  description: string;
  actionLabel: string;
  icon?: string;
  /** A link target, or `onAction` for something other than navigating (a retry). */
  href?: string;
  onAction?: () => void;
}

/** A full-page message with one button: access denied, not found, an error. */
export function ErrorPage({
  title,
  description,
  actionLabel,
  icon,
  href,
  onAction,
}: ErrorPageProps) {
  const button = (
    <Button testId={TEST_IDS.errorPage.action} onClick={onAction}>
      {actionLabel}
    </Button>
  );

  return (
    <ErrorPlaceholder
      fullPage
      icon={icon}
      title={title}
      description={description}
      action={href ? <Link href={href}>{button}</Link> : button}
    />
  );
}
