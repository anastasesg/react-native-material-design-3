import { useBreakpointUp } from '@/hooks/use-breakpoint-up';

/** Whether the window shows two panes: from the expanded breakpoint up. Below it, one pane shows at a time. */
export function useTwoPanes(): boolean {
  return useBreakpointUp('expanded');
}
