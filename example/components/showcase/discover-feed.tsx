import { useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { LoadingIndicator } from 'react-native-material-design/ui/loading-indicator';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { DiscoverCard } from '@/components/showcase/discover-card';
import { EXPANDED_BREAKPOINT, MEDIUM_BREAKPOINT } from '@/constants/breakpoints';
import type { DiscoverItem } from '@/data/discover-data';

/** The window width from which the feed shows four columns instead of three. */
const LARGE_BREAKPOINT = 1200;

/** How many columns the feed has at a window width: 1 compact, 2 medium, 3 expanded and 4 from 1200dp. */
export function columnsFor(windowWidth: number): number {
  if (windowWidth >= LARGE_BREAKPOINT) return 4;
  if (windowWidth >= EXPANDED_BREAKPOINT) return 3;
  if (windowWidth >= MEDIUM_BREAKPOINT) return 2;
  return 1;
}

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
 * position order, so a change of width reflows them. The lead item spans two columns from three columns up.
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
  const { width: windowWidth } = useWindowDimensions();
  const { theme } = useUnistyles();
  const [width, setWidth] = useState(0);

  const gap = theme.spacing[200];
  const columns = columnsFor(windowWidth);
  // Rounded down, so the cards of a row never add up to more than the row and wrap early.
  const column = Math.floor((width - gap * (columns - 1)) / columns);

  return (
    <View>
      <View style={styles.grid} onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
        {width > 0 &&
          items.map((item) => (
            <DiscoverCard
              key={item.id}
              item={item}
              width={item.feature && columns >= 3 ? column * 2 + gap : column}
              favourite={favourites.has(item.id)}
              saved={saved.has(item.id)}
              onFavouriteChange={(selected) => onFavouriteChange(item.id, selected)}
              onSavedChange={(selected) => onSavedChange(item.id, selected)}
              onShare={onShare}
            />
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing[200],
  },
  footer: {
    alignItems: 'center',
    padding: theme.spacing[300],
  },
  muted: {
    color: theme.scheme.onSurfaceVariant,
  },
}));
