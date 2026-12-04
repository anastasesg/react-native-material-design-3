import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { InboxDetail } from '@/components/showcase/inbox-detail';
import { useBreakpointUp } from '@/hooks/use-breakpoint-up';
import { useInbox } from '@/hooks/use-inbox';

/** The open message. The back button shows on a single pane only: two panes keep the list beside it. */
export default function InboxMessageScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { messages } = useInbox();
  const twoPanes = useBreakpointUp('expanded');

  const message = messages.find((m) => m.id === id) ?? null;

  return (
    <View style={styles.screen}>
      <InboxDetail message={message} showBack={!twoPanes} />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.scheme.surface,
  },
}));
