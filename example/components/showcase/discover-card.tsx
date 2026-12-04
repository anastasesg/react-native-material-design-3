import { View } from 'react-native';
import { Button } from 'react-native-material-design/ui/button';
import { ButtonGroup } from 'react-native-material-design/ui/button-group';
import { Card, type CardVariant } from 'react-native-material-design/ui/card';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';
import { LinearProgressIndicator } from 'react-native-material-design/ui/progress-indicator';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import type { DiscoverItem } from '@/data/discover-data';

/** Elevation sets the hierarchy: the lead card lifts, a guide in progress is outlined, the rest sit filled. */
function variantOf(item: DiscoverItem): CardVariant {
  if (item.feature) return 'elevated';
  if (item.visited) return 'outlined';
  return 'filled';
}

type DiscoverCardProps = {
  item: DiscoverItem;
  /** The card's width in dp, set by the feed from its column count. */
  width: number;
  favourite: boolean;
  saved: boolean;
  onFavouriteChange: (selected: boolean) => void;
  onSavedChange: (selected: boolean) => void;
  onShare: () => void;
};

/**
 * One card of the Discover feed: tonal artwork, a title and meta, the progress of a guide, and its actions. The
 * card itself is not pressable, so the buttons inside it receive every touch.
 */
export function DiscoverCard({
  item,
  width,
  favourite,
  saved,
  onFavouriteChange,
  onSavedChange,
  onShare,
}: DiscoverCardProps) {
  styles.useVariants({ tone: item.tone });

  return (
    <Card variant={variantOf(item)} style={styles.card(width)}>
      <View style={[styles.art, item.feature && styles.artFeature]}>
        <Icon name={item.icon} size={48} style={styles.artIcon} />
      </View>
      <View style={styles.body}>
        <Text variant="label" size="medium" style={styles.category}>
          {item.category}
        </Text>
        <Text variant="title" size="medium">
          {item.title}
        </Text>
        <Text variant="label" size="medium" style={styles.muted}>
          {item.meta}
        </Text>
        {item.visited && (
          <View style={styles.progress}>
            <LinearProgressIndicator
              progress={item.visited.done / item.visited.total}
              accessibilityLabel={`${item.visited.done} of ${item.visited.total} visited`}
            />
            <Text variant="label" size="small" style={styles.muted}>
              {item.visited.done} of {item.visited.total} visited
            </Text>
          </View>
        )}
      </View>
      <View style={styles.actions}>
        <ButtonGroup size="small">
          <Button variant="tonal" toggle selected={saved} onSelectedChange={onSavedChange}>
            <Icon name="bookmark" selectedName="bookmark_added" />
            <Text>{saved ? 'Saved' : 'Save'}</Text>
          </Button>
          <Button variant="outlined" onPress={onShare}>
            <Icon name="share" />
            <Text>Share</Text>
          </Button>
        </ButtonGroup>
        <IconButton
          toggle
          variant="tonal"
          selected={favourite}
          onSelectedChange={onFavouriteChange}
          accessibilityLabel="Favourite"
          tooltip={favourite ? 'Remove from favourites' : 'Add to favourites'}
        >
          <Icon name="favorite" />
        </IconButton>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create((theme) => ({
  card: (width: number) => ({
    width,
  }),
  // The card clips nothing, so the artwork rounds its own top corners to the card's `medium` corners.
  art: {
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopLeftRadius: theme.shape.medium,
    borderTopRightRadius: theme.shape.medium,
    variants: {
      tone: {
        primary: { backgroundColor: theme.scheme.primaryContainer },
        secondary: { backgroundColor: theme.scheme.secondaryContainer },
        tertiary: { backgroundColor: theme.scheme.tertiaryContainer },
      },
    },
  },
  artFeature: {
    height: 160,
  },
  artIcon: {
    variants: {
      tone: {
        primary: { color: theme.scheme.onPrimaryContainer },
        secondary: { color: theme.scheme.onSecondaryContainer },
        tertiary: { color: theme.scheme.onTertiaryContainer },
      },
    },
  },
  body: {
    padding: theme.spacing[200],
    gap: theme.spacing[50],
  },
  category: {
    color: theme.scheme.primary,
  },
  muted: {
    color: theme.scheme.onSurfaceVariant,
  },
  progress: {
    gap: theme.spacing[50],
    paddingTop: theme.spacing[100],
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing[100],
    paddingHorizontal: theme.spacing[200],
    paddingBottom: theme.spacing[200],
  },
}));
