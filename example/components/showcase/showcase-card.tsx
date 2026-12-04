import { type Href, Link } from 'expo-router';
import { View } from 'react-native';
import { Card } from 'react-native-material-design-3/ui/card';
import { Icon, type MaterialSymbol } from 'react-native-material-design-3/ui/icon';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

type ShowcaseCardProps = {
  title: string;
  /** The canonical layout the screen shows, such as "List-detail". */
  layout: string;
  description: string;
  icon: MaterialSymbol;
  tone: 'primary' | 'secondary' | 'tertiary';
  /** Where the card goes. A card without one is not built yet and shows greyed out. */
  route?: Href;
};

/** A large card of the Showcase index: tonal artwork, the screen's name, its layout and a line about it. */
export function ShowcaseCard({ title, layout, description, icon, tone, route }: ShowcaseCardProps) {
  const built = route !== undefined;
  styles.useVariants({ tone });

  const card = (
    <Card style={styles.card} variant="elevated" disabled={!built}>
      <View style={styles.art}>
        <Icon name={icon} size={48} />
      </View>
      <View style={styles.body}>
        <Text variant="label" size="large" style={styles.layout}>
          {layout}
        </Text>
        <Text variant="headline" size="small" style={built ? undefined : styles.muted}>
          {title}
        </Text>
        <Text variant="body" size="medium" style={styles.muted}>
          {built ? description : `${description} Coming soon.`}
        </Text>
      </View>
    </Card>
  );

  return built ? (
    <Link href={route} asChild>
      {card}
    </Link>
  ) : (
    card
  );
}

const styles = StyleSheet.create((theme) => ({
  card: {
    width: {
      compact: '100%',
      medium: '48%',
      large: '31%',
    },
    flexGrow: {
      medium: 1,
    },
  },
  art: {
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    variants: {
      tone: {
        primary: { backgroundColor: theme.scheme.primaryContainer },
        secondary: { backgroundColor: theme.scheme.secondaryContainer },
        tertiary: { backgroundColor: theme.scheme.tertiaryContainer },
      },
    },
  },
  body: {
    padding: theme.spacing[300],
    gap: theme.spacing[50],
  },
  layout: {
    color: theme.scheme.primary,
  },
  muted: {
    color: theme.scheme.onSurfaceVariant,
  },
}));
