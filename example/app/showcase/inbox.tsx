import { useEffect, useRef, useState } from 'react';
import { BackHandler, View } from 'react-native';
import { Snackbar, SnackbarAction, SnackbarMessage } from 'react-native-material-design/ui/snackbar';
import { StyleSheet } from 'react-native-unistyles';

import { InboxDetail } from '@/components/showcase/inbox-detail';
import { type InboxFilter, InboxList } from '@/components/showcase/inbox-list';
import { TwoPane } from '@/components/showcase/two-pane';
import { type Message, MESSAGES } from '@/data/inbox-data';
import { useTwoPanes } from '@/hooks/use-two-panes';

type Notice = {
  open: boolean;
  text: string;
  /** The messages an Undo brings back, or none when the notice offers no Undo. */
  restore: Message[];
};

const NO_NOTICE: Notice = { open: false, text: '', restore: [] };

function passes(message: Message, filter: InboxFilter): boolean {
  if (filter === 'unread') return message.unread;
  if (filter === 'starred') return message.starred;
  return true;
}

/**
 * Inbox, the list-detail canonical layout (m3.material.io/foundations/layout/canonical-examples/list-detail). The
 * screen owns what is open, so a resize across the expanded breakpoint keeps the message: two panes show it beside
 * the list, one pane shows it in place of the list.
 */
export default function InboxScreen() {
  const twoPanes = useTwoPanes();
  const [messages, setMessages] = useState<Message[]>(MESSAGES);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<InboxFilter>('all');
  const [marked, setMarked] = useState<ReadonlySet<string>>(new Set());
  const [notice, setNotice] = useState<Notice>(NO_NOTICE);
  const scrollOffsets = useRef(new Map<string, number>());

  const selected = messages.find((m) => m.id === selectedId) ?? null;
  const detailOpen = selected !== null;

  // On a single pane the hardware back button closes the open message and returns to the list.
  useEffect(() => {
    if (twoPanes || !detailOpen) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setSelectedId(null);
      return true;
    });
    return () => subscription.remove();
  }, [twoPanes, detailOpen]);

  const update = (id: string, change: Partial<Message>) =>
    setMessages((current) => current.map((m) => (m.id === id ? { ...m, ...change } : m)));

  const toggleStar = (id: string) =>
    setMessages((current) => current.map((m) => (m.id === id ? { ...m, starred: !m.starred } : m)));

  const open = (id: string) => {
    update(id, { unread: false });
    setSelectedId(id);
  };

  const toggleMark = (id: string) =>
    setMarked((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const remove = (ids: string[], text: string) => {
    const removed = messages.filter((m) => ids.includes(m.id));
    setMessages((current) => current.filter((m) => !ids.includes(m.id)));
    setMarked(new Set());
    if (selectedId !== null && ids.includes(selectedId)) setSelectedId(null);
    setNotice({ open: true, text, restore: removed });
  };

  const archiveMarked = () =>
    remove([...marked], marked.size === 1 ? 'Conversation archived' : `${marked.size} archived`);

  const undo = () => {
    setMessages((current) => [...current, ...notice.restore].sort((a, b) => a.order - b.order));
    setNotice(NO_NOTICE);
  };

  const say = (text: string) => setNotice({ open: true, text, restore: [] });

  return (
    <View style={styles.screen}>
      <TwoPane
        detailOpen={detailOpen}
        list={
          <InboxList
            messages={messages.filter((m) => passes(m, filter))}
            everything={messages}
            filter={filter}
            onFilterChange={setFilter}
            selectedId={selectedId}
            marked={marked}
            onOpen={open}
            onToggleMark={toggleMark}
            onArchiveMarked={archiveMarked}
            onClearMarked={() => setMarked(new Set())}
            onCompose={() => say('Composing is not part of this example')}
          />
        }
        detail={
          <InboxDetail
            message={selected}
            showBack={!twoPanes}
            onBack={() => setSelectedId(null)}
            scrollOffsets={scrollOffsets}
            onReply={() => say('Replying is not part of this example')}
            onArchive={(id) => remove([id], 'Conversation archived')}
            onDelete={(id) => remove([id], 'Conversation deleted')}
            onToggleStar={toggleStar}
            onMarkUnread={(id) => {
              update(id, { unread: true });
              setSelectedId(null);
            }}
          />
        }
      />
      <Snackbar open={notice.open} onOpenChange={(next) => setNotice((current) => ({ ...current, open: next }))}>
        <SnackbarMessage>{notice.text}</SnackbarMessage>
        {notice.restore.length > 0 && <SnackbarAction onPress={undo}>Undo</SnackbarAction>}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.scheme.surface,
  },
}));
