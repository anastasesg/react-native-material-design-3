import { View } from 'react-native';
import { Carousel, CarouselItem } from 'react-native-material-design-3/ui/carousel';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { Text } from 'react-native-material-design-3/ui/text';
import { Display, Hide, mq, StyleSheet } from 'react-native-unistyles';

import type { DiscoverItem } from '@/data/discover-data';

/**
 * The content of an item keeps this width however narrow the item gets. A multi-browse carousel squeezes its
 * outer items to a sliver, and the item clips what does not fit instead of wrapping the title letter by letter.
 */
const CONTENT_WIDTH = 160;

type HeroItemProps = {
  item: DiscoverItem;
  onPress: () => void;
};

function HeroItem({ item, onPress }: HeroItemProps) {
  styles.useVariants({ tone: item.tone });

  return (
    <CarouselItem style={styles.item} accessibilityLabel={item.title} onPress={onPress}>
      <View style={styles.content}>
        <Icon name={item.icon} size={48} style={styles.icon} />
        <Text variant="title" size="medium" numberOfLines={3} style={styles.title}>
          {item.title}
        </Text>
      </View>
    </CarouselItem>
  );
}

type DiscoverHeroProps = {
  items: DiscoverItem[];
  onItemPress: (item: DiscoverItem) => void;
};

/**
 * The hero carousel of the Discover feed: multi-browse on a compact window and hero from medium up. The items are
 * tonal surfaces with a symbol, because the example ships no photos.
 */
export function DiscoverHero({ items, onItemPress }: DiscoverHeroProps) {
  const heroItems = items.map((item) => <HeroItem key={item.id} item={item} onPress={() => onItemPress(item)} />);

  // The carousel measures itself once, so each layout is its own carousel and a change of breakpoint starts it over.
  return (
    <>
      <Display mq={mq.only.width('medium')}>
        <Carousel layout="hero" itemHeight={240}>
          {heroItems}
        </Carousel>
      </Display>
      <Hide mq={mq.only.width('medium')}>
        <Carousel layout="multi-browse" itemHeight={200}>
          {heroItems}
        </Carousel>
      </Hide>
    </>
  );
}

const styles = StyleSheet.create((theme) => ({
  item: {
    variants: {
      tone: {
        primary: { backgroundColor: theme.scheme.primaryContainer },
        secondary: { backgroundColor: theme.scheme.secondaryContainer },
        tertiary: { backgroundColor: theme.scheme.tertiaryContainer },
      },
    },
  },
  content: {
    width: CONTENT_WIDTH,
    flex: 1,
    justifyContent: 'space-between',
    padding: theme.spacing[200],
  },
  icon: {
    variants: {
      tone: {
        primary: { color: theme.scheme.onPrimaryContainer },
        secondary: { color: theme.scheme.onSecondaryContainer },
        tertiary: { color: theme.scheme.onTertiaryContainer },
      },
    },
  },
  title: {
    variants: {
      tone: {
        primary: { color: theme.scheme.onPrimaryContainer },
        secondary: { color: theme.scheme.onSecondaryContainer },
        tertiary: { color: theme.scheme.onTertiaryContainer },
      },
    },
  },
}));
