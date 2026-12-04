import { createContext, type RefObject, useContext } from 'react';

import type { Message } from '@/data/inbox-data';

export type InboxNotice = {
  open: boolean;
  text: string;
  /** The messages an Undo brings back, or none when the notice offers no Undo. */
  restore: Message[];
};

export type Inbox = {
  messages: Message[];
  /** The messages picked with a long press. */
  marked: ReadonlySet<string>;
  notice: InboxNotice;
  /** Where the body of a message was last scrolled to, per message id. */
  scrollOffsets: RefObject<Map<string, number>>;
  markRead: (id: string) => void;
  markUnread: (id: string) => void;
  toggleStar: (id: string) => void;
  toggleMark: (id: string) => void;
  clearMarked: () => void;
  /** Takes the messages out of the list and offers an Undo. */
  remove: (ids: string[], text: string) => void;
  undo: () => void;
  /** Shows a notice with no Undo. */
  say: (text: string) => void;
  setNoticeOpen: (open: boolean) => void;
};

export const InboxContext = createContext<Inbox | null>(null);

/** The messages and what is done to them, which `InboxProvider` keeps above both the list and the open message. */
export function useInbox(): Inbox {
  const inbox = useContext(InboxContext);
  if (!inbox) throw new Error('useInbox must be used within InboxProvider');
  return inbox;
}
