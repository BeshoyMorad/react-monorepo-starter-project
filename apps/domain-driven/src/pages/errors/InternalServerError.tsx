import { useNavigate } from 'react-router';
import { ErrorPlaceholder } from '@workspace/ui/placeholders';
import { TEST_IDS } from '@workspace/core/constants/testIds';
import { paths } from '@/router/paths';

export default function InternalServerError() {
  const navigate = useNavigate();

  return (
    <ErrorPlaceholder
      fullPage
      testId={TEST_IDS.errorPage.action}
      icon="hugeicons--work-alert"
      title="Oops! Something went wrong on our end."
      description="Server issues are often temporary. Try accessing the Packages module again in a few minutes."
      buttonLabel="Back to home"
      buttonAction={() => void navigate(paths.dashboard.root)}
    />
  );
}
