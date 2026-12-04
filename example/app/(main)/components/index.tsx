import { useEvent } from 'expo';
import { Link } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { ScrollView, View } from 'react-native';
import { Card } from 'react-native-material-design-3/ui/card';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { COMPONENT_SECTIONS, COMPONENTS, type RegisteredComponent } from '@/components/home/components';
import { PreviewFrame } from '@/components/home/preview-frame';

const HERO_VIDEO_URL =
  'https://kstatic.googleusercontent.com/files/957183d66ec5fd675f9aad6974f12fcf231bb370922c3719b74ee95d5b9def6efe2f8ebdff687440c688fd14ffc3da460013010ad90dffd34e05b525acbb65f8';

// ---------------------------------------------------------------------------

function ComponentCard({ item }: { item: RegisteredComponent }) {
  const Preview = item.preview;

  return (
    <View style={styles.cell}>
      <Link href={`/components/${item.route}`} asChild>
        <Card variant="elevated">
          <PreviewFrame>
            <Preview />
          </PreviewFrame>
          <View style={styles.cardBody}>
            <Text variant="headline" size="small" numberOfLines={1}>
              {item.label}
            </Text>
            <Text variant="body" size="medium" style={styles.cardDescription} numberOfLines={2}>
              {item.description}
            </Text>
          </View>
        </Card>
      </Link>
    </View>
  );
}

// ---------------------------------------------------------------------------

export default function Page() {
  const player = useVideoPlayer(HERO_VIDEO_URL, (p) => {
    p.loop = true;
    p.muted = true;
  });
  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Card variant="filled" style={styles.heroTextCard}>
          <View style={styles.heroTextInner}>
            <Text variant="display" size="small" style={styles.heroTitle}>
              Components
            </Text>
            <Text variant="body" size="large" style={styles.heroBody}>
              Components are interactive building blocks for creating a user interface. They can be organized into
              categories based on their purpose: Action, containment, communication, navigation, selection, and text
              input.
            </Text>
          </View>
        </Card>
        <Card variant="filled" style={styles.heroVideoCard}>
          <VideoView
            player={player}
            style={styles.heroVideo}
            contentFit="fill"
            nativeControls={false}
            allowsPictureInPicture={false}
          />
          <IconButton
            variant="tonal"
            style={styles.heroPlayButton}
            onPress={() => (isPlaying ? player.pause() : player.play())}
            accessibilityLabel={isPlaying ? 'Pause' : 'Play'}
          >
            <Icon name={isPlaying ? 'pause' : 'play_arrow'} />
          </IconButton>
        </Card>
      </View>

      <View style={styles.sections}>
        {COMPONENT_SECTIONS.map((section) => (
          <View key={section} style={styles.section}>
            <Text variant="display" size="small" style={styles.sectionTitle}>
              {section}
            </Text>
            <View style={styles.sectionContent}>
              {COMPONENTS.filter((item) => item.section === section).map((item) => (
                <ComponentCard key={item.route} item={item} />
              ))}
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme, rt) => ({
  container: {
    flex: 1,
    backgroundColor: theme.scheme.background,
  },
  content: {
    paddingBottom: rt.insets.bottom + theme.spacing[400],
  },

  // Hero — two stacked cards: text + video
  hero: {
    paddingHorizontal: 8,
    paddingTop: {
      compact: 24,
      medium: undefined,
    },
    gap: 12,
    marginBottom: 40,
    flexDirection: {
      medium: 'row',
    },
  },
  heroTextCard: {
    width: {
      medium: '48%',
    },
    aspectRatio: {
      large: 6 / 4,
    },
    flexGrow: 1,
    justifyContent: {
      medium: 'center',
    },
  },
  heroTextInner: {
    padding: 24,
    gap: 8,
  },
  heroTitle: {},
  heroBody: {
    color: theme.scheme.onSurfaceVariant,
  },
  heroVideoCard: {
    width: {
      medium: '48%',
    },
    aspectRatio: {
      large: 6 / 4,
    },
    flexGrow: 1,
    overflow: 'hidden',
  },
  heroVideo: {
    width: '100%',
    aspectRatio: 16 / 9,
  },
  heroPlayButton: {
    position: 'absolute',
    bottom: 4,
    right: 4,
  },

  // Sections
  sections: {
    flex: 1,
    gap: theme.spacing[400],
    paddingHorizontal: {
      compact: theme.spacing[100],
      medium: theme.spacing[200],
    },
  },
  section: {},
  sectionTitle: {
    fontWeight: '500',
    padding: theme.spacing[300],
    color: theme.scheme.onSurface,
  },
  // Each cell pads half the gutter on every side and the grid pulls the outer half back, so the gutter between
  // cards is `space150` and the columns are exact fractions of the row: 1 compact, 2 medium, 3 large.
  sectionContent: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    margin: -theme.spacing[75],
  },

  // Individual card
  cell: {
    padding: theme.spacing[75],
    width: {
      compact: '100%',
      medium: '50%',
      large: '33.3333%',
    },
  },
  cardBody: {
    padding: theme.spacing[300],
    gap: theme.spacing[50],
  },
  cardDescription: {
    color: theme.scheme.onSurfaceVariant,
  },
}));
