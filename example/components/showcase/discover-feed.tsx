import { View } from 'react-native';
import { LoadingIndicator } from 'react-native-material-design-3/ui/loading-indicator';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { DiscoverCard } from '@/components/showcase/discover-card';
import type { DiscoverItem } from '@/data/discover-data';

type DiscoverFeedProps = {
  /** The items to show, in position order. */
  items: DiscoverItem[];
  favourites: ReadonlySet<string>;
  saved: ReadonlySet<string>;
  onFavouriteChange: (id: string, selected: boolean) => void;
  onSavedChange: (id: string, selected: boolean) => void;
  onShare: () => void;
  /** The next page is on its way: the footer shows the loading indicator. */
  loading: boolean;
  /** Nothing is left to load: the footer says so. */
  done: boolean;
};

/**
 * The grid of the Discover feed (m3.material.io/foundations/layout/canonical-examples/feed). Items fill the rows in
 * position order, so a change of width reflows them. The columns come from breakpoint-keyed widths: 1 compact, 2
 * medium, 3 expanded and 4 large. The lead item spans two columns from three columns up.
 */
export function DiscoverFeed({
  items,
  favourites,
  saved,
  onFavouriteChange,
  onSavedChange,
  onShare,
  loading,
  done,
}: DiscoverFeedProps) {
  return (
    <View>
      <View style={styles.grid}>
        {items.map((item) => (
          <View key={item.id} style={item.feature ? styles.featureCell : styles.cell}>
            <DiscoverCard
              item={item}
              favourite={favourites.has(item.id)}
              saved={saved.has(item.id)}
              onFavouriteChange={(selected) => onFavouriteChange(item.id, selected)}
              onSavedChange={(selected) => onSavedChange(item.id, selected)}
              onShare={onShare}
            />
          </View>
        ))}
      </View>
      <View style={styles.footer}>
        {loading && <LoadingIndicator accessibilityLabel="Loading more" />}
        {!loading && items.length === 0 && (
          <Text variant="body" size="large" style={styles.muted}>
            Nothing matches these filters
          </Text>
        )}
        {!loading && done && items.length > 0 && (
          <Text variant="label" size="large" style={styles.muted}>
            You are all caught up
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  // Each cell pads half the gutter on every side and the grid pulls the outer half back, so the gutter between
  // cards is `space200` and the columns are exact fractions of the row.
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    margin: -theme.spacing[100],
  },
  cell: {
    padding: theme.spacing[100],
    width: {
      compact: '100%',
      medium: '50%',
      expanded: '33.3333%',
      large: '25%',
    },
  },
  featureCell: {
    padding: theme.spacing[100],
    width: {
      compact: '100%',
      medium: '50%',
      expanded: '66.6667%',
      large: '50%',
    },
  },
  footer: {
    alignItems: 'center',
    padding: theme.spacing[300],
  },
  muted: {
    color: theme.scheme.onSurfaceVariant,
  },
}));
