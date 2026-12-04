import { type ReactNode, useRef, useState } from 'react';
import { Snackbar, SnackbarAction, SnackbarMessage } from 'react-native-material-design-3/ui/snackbar';

import { type Message, MESSAGES } from '@/data/inbox-data';
import { type Inbox, InboxContext, type InboxNotice } from '@/hooks/use-inbox';
import { toggled } from '@/utilities/toggled';

const NO_NOTICE: InboxNotice = { open: false, text: '', restore: [] };

type InboxProviderProps = {
  children: ReactNode;
};

/**
 * Keeps the Inbox messages, the picked messages and the notice, above the list and the open message. The layout
 * renders it, so a resize across the expanded breakpoint swaps the panes and the state stays.
 */
export function InboxProvider({ children }: InboxProviderProps) {
  const [messages, setMessages] = useState<Message[]>(MESSAGES);
  const [marked, setMarked] = useState<ReadonlySet<string>>(new Set());
  const [notice, setNotice] = useState<InboxNotice>(NO_NOTICE);
  const scrollOffsets = useRef(new Map<string, number>());

  const update = (id: string, change: Partial<Message>) =>
    setMessages((current) => current.map((m) => (m.id === id ? { ...m, ...change } : m)));

  const inbox: Inbox = {
    messages,
    marked,
    notice,
    scrollOffsets,
    markRead: (id) => update(id, { unread: false }),
    markUnread: (id) => update(id, { unread: true }),
    toggleStar: (id) => setMessages((current) => current.map((m) => (m.id === id ? { ...m, starred: !m.starred } : m))),
    toggleMark: (id) => setMarked((current) => toggled(current, id, !current.has(id))),
    clearMarked: () => setMarked(new Set()),
    remove: (ids, text) => {
      const removed = messages.filter((m) => ids.includes(m.id));
      setMessages((current) => current.filter((m) => !ids.includes(m.id)));
      setMarked(new Set());
      setNotice({ open: true, text, restore: removed });
    },
    undo: () => {
      setMessages((current) => [...current, ...notice.restore].sort((a, b) => a.order - b.order));
      setNotice(NO_NOTICE);
    },
    say: (text) => setNotice({ open: true, text, restore: [] }),
    setNoticeOpen: (open) => setNotice((current) => ({ ...current, open })),
  };

  return (
    <InboxContext.Provider value={inbox}>
      {children}
      <Snackbar open={notice.open} onOpenChange={inbox.setNoticeOpen}>
        <SnackbarMessage>{notice.text}</SnackbarMessage>
        {notice.restore.length > 0 && <SnackbarAction onPress={inbox.undo}>Undo</SnackbarAction>}
      </Snackbar>
    </InboxContext.Provider>
  );
}
