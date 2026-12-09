import { useNavigate } from 'react-router';
import { ErrorPlaceholder } from '@workspace/ui/placeholders';
import { TEST_IDS } from '@workspace/core/constants/testIds';
import { paths } from '@/router/paths';

export default function AccessDenied() {
  const navigate = useNavigate();

  return (
    <ErrorPlaceholder
      fullPage
      testId={TEST_IDS.errorPage.action}
      icon="hugeicons--unavailable"
      title="Access Denied!"
      description="We're sorry, but you don't have permission to access this page."
      buttonLabel="Back to home"
      buttonAction={() => void navigate(paths.dashboard.root)}
    />
  );
}
