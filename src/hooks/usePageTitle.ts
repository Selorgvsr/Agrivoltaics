import { useEffect } from 'react';
import { APP_NAME } from '@/utils/constants';

/** Sets the tab title the way the design names its pages: "Next Gen Agrivoltaics – About Us". */
export function usePageTitle(title?: string): void {
  useEffect(() => {
    document.title = title ? `${APP_NAME} – ${title}` : APP_NAME;
  }, [title]);
}
