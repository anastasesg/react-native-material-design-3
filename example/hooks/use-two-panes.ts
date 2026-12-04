import { useWindowDimensions } from 'react-native';

import { EXPANDED_BREAKPOINT } from '@/constants/breakpoints';

/** Whether the window shows two panes: from the expanded breakpoint up. Below it, one pane shows at a time. */
export function useTwoPanes(): boolean {
  const { width } = useWindowDimensions();
  return width >= EXPANDED_BREAKPOINT;
}
