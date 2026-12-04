import { View } from 'react-native';
import { Card } from 'react-native-material-design-3/ui/card';
import { Carousel, CarouselItem } from 'react-native-material-design-3/ui/carousel';
import { Divider } from 'react-native-material-design-3/ui/divider';
import { Icon } from 'react-native-material-design-3/ui/icon';
import {
  List,
  ListItem,
  ListItemContent,
  ListItemLabel,
  ListItemLeading,
  ListItemSupportingText,
  ListItemTrailing,
  ListItemTrailingText,
} from 'react-native-material-design-3/ui/lists';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

// Previews of the Containment components for the All other components section of the home.
// Each is the component the way a consumer writes it, inside a `PreviewFrame` that makes it non-interactive.

export function CardPreview() {
  return (
    <Card variant="outlined" style={styles.card}>
      <View style={styles.cardContent}>
        <Text variant="title" size="medium">
          Card title
        </Text>
        <Text variant="body" size="medium" style={styles.muted}>
          Content and actions about a single subject
        </Text>
      </View>
    </Card>
  );
}

export function CarouselPreview() {
  return (
    <View style={styles.stretch}>
      <Carousel layout="multi-browse" itemHeight={128}>
        <CarouselItem style={styles.carouselPrimary}>
          <Icon name="landscape" />
        </CarouselItem>
        <CarouselItem style={styles.carouselSecondary}>
          <Icon name="park" />
        </CarouselItem>
        <CarouselItem style={styles.carouselTertiary}>
          <Icon name="beach_access" />
        </CarouselItem>
        <CarouselItem style={styles.carouselPrimary}>
          <Icon name="sailing" />
        </CarouselItem>
      </Carousel>
    </View>
  );
}

export function DividerPreview() {
  return (
    <View style={styles.stretchColumn}>
      <Text variant="body" size="medium">
        Item above
      </Text>
      <Divider />
      <Text variant="body" size="medium">
        Item below
      </Text>
    </View>
  );
}

export function ListPreview() {
  return (
    <View style={styles.stretchRounded}>
      <List>
        <ListItem lines={2}>
          <ListItemLeading>
            <Icon name="person" />
          </ListItemLeading>
          <ListItemContent>
            <ListItemLabel>Alice</ListItemLabel>
            <ListItemSupportingText>Designer</ListItemSupportingText>
          </ListItemContent>
          <ListItemTrailing>
            <ListItemTrailingText>Mar 8</ListItemTrailingText>
          </ListItemTrailing>
        </ListItem>
        <ListItem lines={2}>
          <ListItemLeading>
            <Icon name="person" />
          </ListItemLeading>
          <ListItemContent>
            <ListItemLabel>Bruno</ListItemLabel>
            <ListItemSupportingText>Engineer</ListItemSupportingText>
          </ListItemContent>
          <ListItemTrailing>
            <ListItemTrailingText>Mar 6</ListItemTrailingText>
          </ListItemTrailing>
        </ListItem>
      </List>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  stretch: {
    alignSelf: 'stretch',
  },
  stretchColumn: {
    alignSelf: 'stretch',
    gap: theme.spacing[200],
    paddingHorizontal: theme.spacing[200],
  },
  stretchRounded: {
    alignSelf: 'stretch',
    borderRadius: theme.shape.medium,
    overflow: 'hidden',
  },
  card: {
    alignSelf: 'stretch',
  },
  cardContent: {
    padding: theme.spacing[200],
    gap: theme.spacing[50],
  },
  muted: {
    color: theme.scheme.onSurfaceVariant,
  },
  carouselPrimary: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.scheme.primaryContainer,
  },
  carouselSecondary: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.scheme.secondaryContainer,
  },
  carouselTertiary: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.scheme.tertiaryContainer,
  },
}));
