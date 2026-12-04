import { useGlobalSearchParams, useRouter } from 'expo-router';

import { type InboxFilter, parseInboxFilter } from '@/data/inbox-data';
import { useBreakpointUp } from '@/hooks/use-breakpoint-up';
import { useInbox } from '@/hooks/use-inbox';

type InboxRoute = {
  /** The filter in the URL: `?filter=`. */
  filter: InboxFilter;
  setFilter: (filter: InboxFilter) => void;
  /** Marks the message read and opens it. A single pane pushes it, so back returns to the list; two panes replace it. */
  open: (id: string) => void;
  /** Closes the open message: back on a single pane, the list route on two panes. */
  close: () => void;
};

/**
 * What the Inbox keeps in the URL: the open message is the route `inbox/[id]` and the filter a search param, so a
 * link or a reload restores both. Every move carries the filter along.
 */
export function useInboxRoute(): InboxRoute {
  const router = useRouter();
  const twoPanes = useBreakpointUp('expanded');
  const { markRead } = useInbox();
  const { filter: param } = useGlobalSearchParams<{ filter?: string }>();
  const filter = parseInboxFilter(param);

  const list = { pathname: '/showcase/inbox', params: { filter } } as const;

  return {
    filter,
    setFilter: (next) => router.setParams({ filter: next }),
    open: (id) => {
      markRead(id);
      const href = { pathname: '/showcase/inbox/[id]', params: { id, filter } } as const;
      if (twoPanes) router.replace(href);
      else router.push(href);
    },
    close: () => {
      if (!twoPanes && router.canGoBack()) router.back();
      else router.replace(list);
    },
  };
}
