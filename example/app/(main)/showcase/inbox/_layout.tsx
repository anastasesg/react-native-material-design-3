import { Slot, Stack, useGlobalSearchParams } from 'expo-router';
import { Display, Hide, mq } from 'react-native-unistyles';

import { InboxList } from '@/components/showcase/inbox-list';
import { InboxProvider } from '@/components/showcase/inbox-provider';
import { TwoPane } from '@/components/showcase/two-pane';

/** A deep link to a message still has the list under it on a single pane. */
export const unstable_settings = { anchor: 'index' };

/** The list beside the route of the open message, which the `Slot` renders. */
function TwoPanes() {
  const { id } = useGlobalSearchParams<{ id?: string }>();

  return <TwoPane list={<InboxList selectedId={id} />} detail={<Slot />} />;
}

/**
 * Inbox, the list-detail canonical layout (m3.material.io/foundations/layout/canonical-examples/list-detail). The
 * open message is the route `inbox/[id]` and the filter a search param. From the expanded breakpoint the list sits
 * beside that route; below it a stack shows the list and pushes the message on it. The provider sits above both, so a
 * resize swaps the panes and the messages stay.
 */
export default function InboxLayout() {
  return (
    <InboxProvider>
      <Display mq={mq.only.width('expanded')}>
        <TwoPanes />
      </Display>
      <Hide mq={mq.only.width('expanded')}>
        <Stack screenOptions={{ headerShown: false }} />
      </Hide>
    </InboxProvider>
  );
}
