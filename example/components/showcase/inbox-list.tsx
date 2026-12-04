import { useRef, useState } from 'react';
import { type NativeScrollEvent, type NativeSyntheticEvent, ScrollView, View } from 'react-native';
import { Badge } from 'react-native-material-design/ui/badge';
import { Chip } from 'react-native-material-design/ui/chips';
import { ExtendedFAB } from 'react-native-material-design/ui/extended-fab';
import { FAB } from 'react-native-material-design/ui/fab';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';
import {
  List,
  ListItem,
  ListItemContent,
  ListItemLabel,
  ListItemLeading,
  ListItemLeadingAvatar,
  ListItemSupportingText,
  ListItemTrailing,
  ListItemTrailingText,
} from 'react-native-material-design/ui/lists';
import {
  Search,
  SearchBack,
  SearchBar,
  SearchContent,
  SearchHeader,
  SearchInput,
  SearchLeading,
  SearchView,
} from 'react-native-material-design/ui/search';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { initialsOf, type Message } from '@/data/inbox-data';
import { useBreakpointUp } from '@/hooks/use-breakpoint-up';
import { useTwoPanes } from '@/hooks/use-two-panes';

export type InboxFilter = 'all' | 'unread' | 'starred';

const FILTERS: { value: InboxFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread' },
  { value: 'starred', label: 'Starred' },
];

/** A scroll of more than this many dp in one direction collapses or restores the compose button. */
const SCROLL_THRESHOLD = 4;

type InboxListProps = {
  /** The messages the current filter lets through. */
  messages: Message[];
  /** Every message, the source of the search results. */
  everything: Message[];
  filter: InboxFilter;
  onFilterChange: (filter: InboxFilter) => void;
  /** The open message. The list shows it selected on two panes only. */
  selectedId: string | null;
  /** The messages picked with a long press. */
  marked: ReadonlySet<string>;
  onOpen: (id: string) => void;
  onToggleMark: (id: string) => void;
  onArchiveMarked: () => void;
  onClearMarked: () => void;
  onCompose: () => void;
};

/** The list pane of the Inbox: a search bar, filter chips, the messages and a compose button. */
export function InboxList({
  messages,
  everything,
  filter,
  onFilterChange,
  selectedId,
  marked,
  onOpen,
  onToggleMark,
  onArchiveMarked,
  onClearMarked,
  onCompose,
}: InboxListProps) {
  const twoPanes = useTwoPanes();
  const docked = useBreakpointUp('medium');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [scrolledDown, setScrolledDown] = useState(false);
  const lastOffset = useRef(0);

  const needle = query.trim().toLowerCase();
  const results = needle
    ? everything.filter((m) => `${m.sender} ${m.subject} ${m.preview}`.toLowerCase().includes(needle))
    : everything;

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offset = event.nativeEvent.contentOffset.y;
    const delta = offset - lastOffset.current;
    lastOffset.current = offset;
    if (offset <= 0) setScrolledDown(false);
    else if (delta > SCROLL_THRESHOLD) setScrolledDown(true);
    else if (delta < -SCROLL_THRESHOLD) setScrolledDown(false);
  };

  const openFromSearch = (id: string) => {
    setSearchOpen(false);
    setQuery('');
    onOpen(id);
  };

  const picking = marked.size > 0;

  return (
    <View style={styles.pane}>
      <View style={styles.search}>
        <Search open={searchOpen} onOpenChange={setSearchOpen} layout={docked ? 'docked' : 'full-screen'}>
          <SearchBar>
            <SearchLeading>
              <Icon name="search" />
            </SearchLeading>
            <SearchInput placeholder="Search mail" value={query} />
          </SearchBar>
          <SearchView>
            <SearchHeader>
              <SearchBack />
              <SearchInput placeholder="Search mail" value={query} onChangeText={setQuery} autoFocus />
            </SearchHeader>
            <SearchContent>
              {results.length === 0 ? (
                <View style={styles.empty}>
                  <Text variant="body" size="large" style={styles.muted}>
                    No messages match
                  </Text>
                </View>
              ) : (
                <List>
                  {results.map((m) => (
                    <ListItem key={m.id} lines={2} onPress={() => openFromSearch(m.id)}>
                      <ListItemLeading>
                        <ListItemLeadingAvatar>{initialsOf(m.sender)}</ListItemLeadingAvatar>
                      </ListItemLeading>
                      <ListItemContent>
                        <ListItemLabel numberOfLines={1}>{m.sender}</ListItemLabel>
                        <ListItemSupportingText numberOfLines={1}>{m.preview}</ListItemSupportingText>
                      </ListItemContent>
                    </ListItem>
                  ))}
                </List>
              )}
            </SearchContent>
          </SearchView>
        </Search>
      </View>

      {picking ? (
        <View style={styles.pickRow}>
          <IconButton accessibilityLabel="Clear selection" onPress={onClearMarked}>
            <Icon name="close" />
          </IconButton>
          <Text variant="title" size="medium" style={styles.pickCount}>
            {marked.size} selected
          </Text>
          <IconButton accessibilityLabel="Archive selected" onPress={onArchiveMarked}>
            <Icon name="archive" />
          </IconButton>
        </View>
      ) : (
        <View style={styles.chips}>
          {FILTERS.map((f) => (
            <Chip
              key={f.value}
              type="filter"
              selected={filter === f.value}
              onSelectedChange={(selected) => {
                if (selected) onFilterChange(f.value);
              }}
            >
              <Icon selectedName="check" />
              <Text>{f.label}</Text>
            </Chip>
          ))}
        </View>
      )}

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        {messages.length === 0 ? (
          <View style={styles.empty}>
            <Text variant="body" size="large" style={styles.muted}>
              Nothing here
            </Text>
          </View>
        ) : (
          <List accessibilityLabel="Messages">
            {messages.map((m) => (
              <ListItem
                key={m.id}
                lines={2}
                selected={marked.has(m.id) || (twoPanes && selectedId === m.id)}
                onPress={() => (picking ? onToggleMark(m.id) : onOpen(m.id))}
                onLongPress={() => onToggleMark(m.id)}
              >
                <ListItemLeading>
                  <ListItemLeadingAvatar>{initialsOf(m.sender)}</ListItemLeadingAvatar>
                </ListItemLeading>
                <ListItemContent>
                  <ListItemLabel numberOfLines={1} style={m.unread ? styles.nameUnread : styles.name}>
                    {m.sender}
                  </ListItemLabel>
                  <ListItemSupportingText numberOfLines={1}>{m.subject}</ListItemSupportingText>
                </ListItemContent>
                <ListItemTrailing style={styles.trailing}>
                  <ListItemTrailingText>{m.time}</ListItemTrailingText>
                  {m.unread && <Badge size="small" />}
                </ListItemTrailing>
              </ListItem>
            ))}
          </List>
        )}
      </ScrollView>

      {twoPanes || scrolledDown ? (
        <FAB style={styles.fab} accessibilityLabel="Compose" onPress={onCompose}>
          <Icon name="edit" />
        </FAB>
      ) : (
        <ExtendedFAB style={styles.fab} onPress={onCompose}>
          <Icon name="edit" />
          <Text>Compose</Text>
        </ExtendedFAB>
      )}
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  pane: {
    flex: 1,
    backgroundColor: {
      compact: theme.scheme.surface,
      expanded: theme.scheme.surfaceContainerLow,
    },
    borderRadius: {
      compact: 0,
      expanded: theme.shape.large,
    },
    overflow: 'hidden',
    marginTop: {
      compact: 0,
      expanded: rt.insets.top + theme.spacing[200],
    },
    marginBottom: {
      compact: 0,
      expanded: rt.insets.bottom + theme.spacing[300],
    },
    paddingTop: {
      compact: rt.insets.top,
      expanded: 0,
    },
  },
  search: {
    paddingHorizontal: {
      compact: theme.spacing[200],
      medium: theme.spacing[300],
    },
    paddingTop: theme.spacing[200],
  },
  chips: {
    flexDirection: 'row',
    gap: theme.spacing[100],
    paddingHorizontal: {
      compact: theme.spacing[200],
      medium: theme.spacing[300],
    },
    paddingVertical: theme.spacing[200],
  },
  pickRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[100],
    paddingHorizontal: theme.spacing[100],
    paddingVertical: theme.spacing[100],
  },
  pickCount: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing[900] + theme.spacing[300],
  },
  name: {
    ...theme.typography.title.small,
  },
  nameUnread: {
    ...theme.typography.emphasized.title.small,
  },
  trailing: {
    alignItems: 'flex-end',
    gap: theme.spacing[100],
  },
  empty: {
    padding: theme.spacing[300],
    alignItems: 'center',
  },
  muted: {
    color: theme.scheme.onSurfaceVariant,
  },
  fab: {
    position: 'absolute',
    right: theme.spacing[200],
    bottom: theme.spacing[200],
  },
}));
