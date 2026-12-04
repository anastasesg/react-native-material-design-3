import { View } from 'react-native';
import { Display, Hide, mq, StyleSheet } from 'react-native-unistyles';

import { InboxDetail } from '@/components/showcase/inbox-detail';
import { InboxList } from '@/components/showcase/inbox-list';

/** The list on a single pane. From the expanded breakpoint the layout already shows it, so this is the empty detail. */
export default function InboxIndexScreen() {
  return (
    <View style={styles.screen}>
      <Hide mq={mq.only.width('expanded')}>
        <InboxList />
      </Hide>
      <Display mq={mq.only.width('expanded')}>
        <InboxDetail message={null} showBack={false} />
      </Display>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.scheme.surface,
  },
}));
