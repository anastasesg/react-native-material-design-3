import type { ReactNode } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { EXPANDED_BREAKPOINT } from '../../constants/breakpoints';

/** Width of the leading pane on expanded windows. */
const LIST_PANE_WIDTH = 360;

/** Whether the window shows two panes: from the expanded breakpoint up. Below it, one pane shows at a time. */
export function useTwoPanes(): boolean {
  const { width } = useWindowDimensions();
  return width >= EXPANDED_BREAKPOINT;
}

type TwoPaneProps = {
  /** The leading pane: the list of a list-detail layout. */
  list: ReactNode;
  /** The trailing pane: the detail of a list-detail layout. */
  detail: ReactNode;
  /** Below the expanded breakpoint only one pane shows: the detail when this is true, the list when it is not. */
  detailOpen: boolean;
};

/**
 * The two-pane scaffold of the canonical list-detail layout. From the expanded breakpoint the list sits at 360dp
 * beside the detail with 24dp margins and a 24dp gap between the panes (`space300`). Below it one pane fills the
 * window, edge to edge. A pane keeps its own state when it is hidden and shown again, because the screen that
 * renders `TwoPane` owns that state.
 */
export function TwoPane({ list, detail, detailOpen }: TwoPaneProps) {
  const twoPanes = useTwoPanes();

  if (!twoPanes) {
    return <View style={styles.single}>{detailOpen ? detail : list}</View>;
  }

  return (
    <View style={styles.row}>
      <View style={styles.listPane}>{list}</View>
      <View style={styles.detailPane}>{detail}</View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  single: {
    flex: 1,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    gap: theme.spacing[300],
    paddingHorizontal: theme.spacing[300],
  },
  listPane: {
    width: LIST_PANE_WIDTH,
  },
  detailPane: {
    flex: 1,
  },
}));
