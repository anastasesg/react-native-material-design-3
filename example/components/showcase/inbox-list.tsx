import { useRef, useState } from 'react';
import { type NativeScrollEvent, type NativeSyntheticEvent, ScrollView, View } from 'react-native';
import { Badge } from 'react-native-material-design-3/ui/badge';
import { Chip } from 'react-native-material-design-3/ui/chips';
import { ExtendedFAB } from 'react-native-material-design-3/ui/extended-fab';
import { FAB } from 'react-native-material-design-3/ui/fab';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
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
} from 'react-native-material-design-3/ui/lists';
import {
  Search,
  SearchBack,
  SearchBar,
  SearchContent,
  SearchHeader,
  SearchInput,
  SearchLeading,
  SearchView,
} from 'react-native-material-design-3/ui/search';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { INBOX_FILTERS, initialsOf, passesFilter } from '@/data/inbox-data';
import { useBreakpointUp } from '@/hooks/use-breakpoint-up';
import { useInbox } from '@/hooks/use-inbox';
import { useInboxRoute } from '@/hooks/use-inbox-route';

/** A scroll of more than this many dp in one direction collapses or restores the compose button. */
const SCROLL_THRESHOLD = 4;

type InboxListProps = {
  /** The open message, which the list shows selected. Only the two-pane layout passes it. */
  selectedId?: string;
};

/** The list pane of the Inbox: a search bar, filter chips, the messages and a compose button. */
export function InboxList({ selectedId }: InboxListProps) {
  const { messages: everything, marked, toggleMark, clearMarked, remove, say } = useInbox();
  const { filter, setFilter, open, close } = useInboxRoute();
  const docked = useBreakpointUp('medium');
  const wide = useBreakpointUp('expanded');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [scrolledDown, setScrolledDown] = useState(false);
  const lastOffset = useRef(0);

  const messages = everything.filter((m) => passesFilter(m, filter));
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
    open(id);
  };

  const compose = () => say('Composing is not part of this example');

  const picking = marked.size > 0;

  const archiveMarked = () => {
    remove([...marked], marked.size === 1 ? 'Conversation archived' : `${marked.size} archived`);
    if (selectedId !== undefined && marked.has(selectedId)) close();
  };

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
          <IconButton accessibilityLabel="Clear selection" onPress={clearMarked}>
            <Icon name="close" />
          </IconButton>
          <Text variant="title" size="medium" style={styles.pickCount}>
            {marked.size} selected
          </Text>
          <IconButton accessibilityLabel="Archive selected" onPress={archiveMarked}>
            <Icon name="archive" />
          </IconButton>
        </View>
      ) : (
        <View style={styles.chips}>
          {INBOX_FILTERS.map((f) => (
            <Chip
              key={f.value}
              type="filter"
              selected={filter === f.value}
              onSelectedChange={(selected) => {
                if (selected) setFilter(f.value);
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
                selected={marked.has(m.id) || selectedId === m.id}
                onPress={() => (picking ? toggleMark(m.id) : open(m.id))}
                onLongPress={() => toggleMark(m.id)}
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

      {wide || scrolledDown ? (
        <FAB style={styles.fab} accessibilityLabel="Compose" onPress={compose}>
          <Icon name="edit" />
        </FAB>
      ) : (
        <ExtendedFAB style={styles.fab} onPress={compose}>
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
