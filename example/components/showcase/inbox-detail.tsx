import { type RefObject, useRef } from 'react';
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  ScrollView,
  type ScrollViewInstance,
  View,
} from 'react-native';
import { AppbarActions, AppbarHeader, AppbarLeading, AppbarRow } from 'react-native-material-design-3/ui/app-bar';
import { Divider } from 'react-native-material-design-3/ui/divider';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import { ListItemLeadingAvatar } from 'react-native-material-design-3/ui/lists';
import { Menu, MenuItem, MenuItemLabel, MenuTrigger, MenuView } from 'react-native-material-design-3/ui/menus';
import { Text } from 'react-native-material-design-3/ui/text';
import { Toolbar, ToolbarContainer } from 'react-native-material-design-3/ui/toolbars';
import { StyleSheet } from 'react-native-unistyles';

import { initialsOf, type Message } from '@/data/inbox-data';
import { useInbox } from '@/hooks/use-inbox';
import { useInboxRoute } from '@/hooks/use-inbox-route';

type InboxDetailProps = {
  /** The open message, or null when nothing is selected, which shows an empty state. */
  message: Message | null;
  /** Whether the app bar shows a back button: on a single pane only. */
  showBack: boolean;
};

/** The detail pane of the Inbox: the open message with an app bar, an overflow menu and a floating toolbar. */
export function InboxDetail({ message, showBack }: InboxDetailProps) {
  const { scrollOffsets, toggleStar, markUnread, remove, say } = useInbox();
  const { close } = useInboxRoute();

  const archive = (id: string) => {
    remove([id], 'Conversation archived');
    close();
  };
  const discard = (id: string) => {
    remove([id], 'Conversation deleted');
    close();
  };
  const unread = (id: string) => {
    markUnread(id);
    close();
  };

  return (
    <View style={styles.pane}>
      <AppbarHeader variant="small">
        <AppbarRow>
          {showBack && (
            <AppbarLeading>
              <IconButton accessibilityLabel="Back to the list" tooltip="Back" onPress={close}>
                <Icon name="arrow_back" />
              </IconButton>
            </AppbarLeading>
          )}
          {message && (
            <AppbarActions>
              <IconButton
                toggle
                selected={message.starred}
                onSelectedChange={() => toggleStar(message.id)}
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
                  <MenuItem onPress={() => unread(message.id)}>
                    <Icon name="mark_email_unread" />
                    <MenuItemLabel>Mark as unread</MenuItemLabel>
                  </MenuItem>
                  <MenuItem onPress={() => discard(message.id)}>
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
          <View pointerEvents="box-none" style={styles.toolbarHost}>
            <Toolbar variant="floating">
              <ToolbarContainer>
                <IconButton
                  accessibilityLabel="Reply"
                  tooltip="Reply"
                  onPress={() => say('Replying is not part of this example')}
                >
                  <Icon name="reply" />
                </IconButton>
                <IconButton accessibilityLabel="Archive" tooltip="Archive" onPress={() => archive(message.id)}>
                  <Icon name="archive" />
                </IconButton>
                <IconButton accessibilityLabel="Delete" tooltip="Delete" onPress={() => discard(message.id)}>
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
  toolbarHost: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: {
      compact: theme.spacing[200],
      expanded: theme.spacing[200] + rt.insets.bottom + theme.spacing[300],
    },
    alignItems: 'center',
  },
}));
