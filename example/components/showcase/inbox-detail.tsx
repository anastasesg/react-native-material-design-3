import { type RefObject, useRef } from 'react';
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  ScrollView,
  type ScrollViewInstance,
  View,
} from 'react-native';
import { AppbarActions, AppbarHeader, AppbarLeading, AppbarRow } from 'react-native-material-design/ui/app-bar';
import { Divider } from 'react-native-material-design/ui/divider';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';
import { ListItemLeadingAvatar } from 'react-native-material-design/ui/lists';
import { Menu, MenuItem, MenuItemLabel, MenuTrigger, MenuView } from 'react-native-material-design/ui/menus';
import { Text } from 'react-native-material-design/ui/text';
import { Toolbar, ToolbarContainer } from 'react-native-material-design/ui/toolbars';
import { StyleSheet } from 'react-native-unistyles';

import { initialsOf, type Message } from '@/data/inbox-data';
import { useTwoPanes } from '@/hooks/use-two-panes';

type InboxDetailProps = {
  /** The open message, or null when nothing is selected, which shows an empty state. */
  message: Message | null;
  /** Whether the app bar shows a back button: on a single pane only. */
  showBack: boolean;
  onBack: () => void;
  /** Where the body of a message was last scrolled to, per message id. */
  scrollOffsets: RefObject<Map<string, number>>;
  onReply: () => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleStar: (id: string) => void;
  onMarkUnread: (id: string) => void;
};

/** The detail pane of the Inbox: the open message with an app bar, an overflow menu and a floating toolbar. */
export function InboxDetail({
  message,
  showBack,
  onBack,
  scrollOffsets,
  onReply,
  onArchive,
  onDelete,
  onToggleStar,
  onMarkUnread,
}: InboxDetailProps) {
  const twoPanes = useTwoPanes();

  return (
    <View style={styles.pane}>
      <AppbarHeader variant="small">
        <AppbarRow>
          {showBack && (
            <AppbarLeading>
              <IconButton accessibilityLabel="Back to the list" tooltip="Back" onPress={onBack}>
                <Icon name="arrow_back" />
              </IconButton>
            </AppbarLeading>
          )}
          {message && (
            <AppbarActions>
              <IconButton
                toggle
                selected={message.starred}
                onSelectedChange={() => onToggleStar(message.id)}
                accessibilityLabel="Star"
                tooltip={message.starred ? 'Remove star' : 'Star'}
              >
                <Icon name="star" selectedName="star_rate" />
              </IconButton>
              <Menu>
                <MenuTrigger asChild>
                  <IconButton accessibilityLabel="More options" tooltip="More options">
                    <Icon name="more_vert" />
                  </IconButton>
                </MenuTrigger>
                <MenuView>
                  <MenuItem onPress={() => onMarkUnread(message.id)}>
                    <Icon name="mark_email_unread" />
                    <MenuItemLabel>Mark as unread</MenuItemLabel>
                  </MenuItem>
                  <MenuItem onPress={() => onDelete(message.id)}>
                    <Icon name="delete" />
                    <MenuItemLabel>Delete</MenuItemLabel>
                  </MenuItem>
                </MenuView>
              </Menu>
            </AppbarActions>
          )}
        </AppbarRow>
      </AppbarHeader>

      {message ? (
        <>
          <MessageBody key={message.id} message={message} scrollOffsets={scrollOffsets} />
          <View pointerEvents="box-none" style={styles.toolbarHost(twoPanes)}>
            <Toolbar variant="floating">
              <ToolbarContainer>
                <IconButton accessibilityLabel="Reply" tooltip="Reply" onPress={onReply}>
                  <Icon name="reply" />
                </IconButton>
                <IconButton accessibilityLabel="Archive" tooltip="Archive" onPress={() => onArchive(message.id)}>
                  <Icon name="archive" />
                </IconButton>
                <IconButton accessibilityLabel="Delete" tooltip="Delete" onPress={() => onDelete(message.id)}>
                  <Icon name="delete" />
                </IconButton>
              </ToolbarContainer>
            </Toolbar>
          </View>
        </>
      ) : (
        <View style={styles.empty}>
          <Icon name="mail" />
          <Text variant="title" size="medium" style={styles.muted}>
            Select a message to read it
          </Text>
        </View>
      )}
    </View>
  );
}

type MessageBodyProps = {
  message: Message;
  scrollOffsets: RefObject<Map<string, number>>;
};

/** The scrolling body of one message. It is keyed by message, so it opens where that message was left. */
function MessageBody({ message, scrollOffsets }: MessageBodyProps) {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const restored = useRef(false);

  const restore = () => {
    if (restored.current) return;
    restored.current = true;
    const offset = scrollOffsets.current.get(message.id);
    if (offset) scrollRef.current?.scrollTo({ y: offset, animated: false });
  };

  const remember = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    scrollOffsets.current.set(message.id, event.nativeEvent.contentOffset.y);
  };

  return (
    <ScrollView
      ref={scrollRef}
      style={styles.scroll}
      contentContainerStyle={styles.body}
      onContentSizeChange={restore}
      onScroll={remember}
      scrollEventThrottle={16}
    >
      <Text variant="headline" size="small">
        {message.subject}
      </Text>
      <View style={styles.sender}>
        <ListItemLeadingAvatar>{initialsOf(message.sender)}</ListItemLeadingAvatar>
        <View style={styles.senderText}>
          <Text variant="title" size="small">
            {message.sender}
          </Text>
          <Text variant="label" size="medium" style={styles.muted}>
            to me · {message.time}
          </Text>
        </View>
      </View>
      <Divider />
      {message.body.map((paragraph) => (
        <Text key={paragraph} variant="body" size="large">
          {paragraph}
        </Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  pane: {
    flex: 1,
    backgroundColor: theme.scheme.surface,
  },
  scroll: {
    flex: 1,
  },
  body: {
    gap: theme.spacing[200],
    paddingHorizontal: {
      compact: theme.spacing[200],
      medium: theme.spacing[300],
    },
    paddingTop: theme.spacing[200],
    paddingBottom: theme.spacing[900] + theme.spacing[300],
  },
  sender: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[200],
  },
  senderText: {
    flex: 1,
  },
  muted: {
    color: theme.scheme.onSurfaceVariant,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing[200],
  },
  toolbarHost: (twoPanes: boolean) => ({
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: theme.spacing[200] + (twoPanes ? rt.insets.bottom + theme.spacing[300] : 0),
    alignItems: 'center',
  }),
}));
