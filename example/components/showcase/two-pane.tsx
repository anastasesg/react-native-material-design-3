import type { ReactNode } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

/** Width of the leading pane. */
const LIST_PANE_WIDTH = 360;

type TwoPaneProps = {
  /** The leading pane: the list of a list-detail layout. */
  list: ReactNode;
  /** The trailing pane: the detail of a list-detail layout. */
  detail: ReactNode;
};

/**
 * The two-pane scaffold of the canonical list-detail layout: the list at 360dp beside the detail, with 24dp margins
 * and a 24dp gap between the panes (`space300`). The screen renders it from the expanded breakpoint up and keeps the
 * state of both panes above it, so a pane that is hidden and shown again keeps what it showed.
 */
export function TwoPane({ list, detail }: TwoPaneProps) {
  return (
    <View style={styles.row}>
      <View style={styles.listPane}>{list}</View>
      <View style={styles.detailPane}>{detail}</View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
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
