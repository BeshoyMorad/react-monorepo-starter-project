import { useLocation, useNavigate } from 'react-router';
import { Tabs, type Tab } from '@workspace/ui/Tabs';

export interface RouteTabsProps {
  /** Each tab's `value` is the path it opens. */
  tabs: Tab[];
}

/** Tabs that are pages: the URL picks the active tab and a click navigates. */
export function RouteTabs({ tabs }: RouteTabsProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return <Tabs tabs={tabs} value={pathname} onValueChange={(path) => void navigate(path)} />;
}
