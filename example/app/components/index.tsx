import { useEvent } from 'expo';
import { Href, useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import type { ComponentType } from 'react';
import { ScrollView, View } from 'react-native';
import { Card } from 'react-native-material-design/ui/card';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import {
  ButtonGroupPreview,
  ButtonPreview,
  ExtendedFABPreview,
  FABMenuPreview,
  FABPreview,
  IconButtonPreview,
  SplitButtonPreview,
} from '@/components/home/button-previews';
import { BadgePreview, DialogPreview, SnackbarPreview, TooltipPreview } from '@/components/home/communication-previews';
import { CardPreview, CarouselPreview, DividerPreview, ListPreview } from '@/components/home/containment-previews';
import {
  AppBarPreview,
  MenuPreview,
  SearchPreview,
  TabsPreview,
  TextFieldPreview,
  ToolbarPreview,
} from '@/components/home/navigation-and-input-previews';
import {
  NavigationBarPreview,
  NavigationDrawerPreview,
  NavigationRailPreview,
} from '@/components/home/navigation-previews';
import { DatePickerPreview, TimePickerPreview } from '@/components/home/picker-previews';
import { PreviewFrame } from '@/components/home/preview-frame';
import { LoadingIndicatorPreview, ProgressIndicatorPreview } from '@/components/home/progress-previews';
import {
  CheckboxPreview,
  ChipsPreview,
  RadioButtonPreview,
  SliderPreview,
  SwitchPreview,
} from '@/components/home/selection-previews';
import { BottomSheetPreview, SideSheetPreview } from '@/components/home/sheet-previews';

const HERO_VIDEO_URL =
  'https://kstatic.googleusercontent.com/files/957183d66ec5fd675f9aad6974f12fcf231bb370922c3719b74ee95d5b9def6efe2f8ebdff687440c688fd14ffc3da460013010ad90dffd34e05b525acbb65f8';

// ---------------------------------------------------------------------------
// Component data — organized by category to match the M3 components page
// route: string  = implemented, navigable
// route: undefined = not yet implemented, shown greyed out
// ---------------------------------------------------------------------------

type ComponentItem = {
  label: string;
  description: string;
  /** The live component the card shows. */
  preview: ComponentType;
  route?: Href;
};

type Section = {
  title: string;
  items: ComponentItem[];
};

const SECTIONS: Section[] = [
  {
    title: 'Buttons',
    items: [
      {
        label: 'Button groups',
        description: 'Organize buttons and add interactions between them',
        route: '/components/button-groups',
        preview: ButtonGroupPreview,
      },
      {
        label: 'Buttons',
        description: 'Prompt most actions in a UI',
        route: '/components/buttons',
        preview: ButtonPreview,
      },
      {
        label: 'Extended FABs',
        description: 'Help people take primary actions',
        route: '/components/extended-fabs',
        preview: ExtendedFABPreview,
      },
      {
        label: 'FAB menu',
        description: 'Opens from a FAB to display related actions',
        route: '/components/fab-menu',
        preview: FABMenuPreview,
      },
      {
        label: 'FABs',
        description: 'Floating action buttons for primary actions',
        route: '/components/fabs',
        preview: FABPreview,
      },
      {
        label: 'Icon buttons',
        description: 'Take actions with a single tap',
        route: '/components/icon-buttons',
        preview: IconButtonPreview,
      },
      {
        label: 'Split button',
        description: 'Open a menu for more options related to an action',
        route: '/components/split-buttons',
        preview: SplitButtonPreview,
      },
    ],
  },
  {
    title: 'Date & time pickers',
    items: [
      {
        label: 'Date pickers',
        description: 'Let people select a date or range of dates',
        route: '/components/date-picker',
        preview: DatePickerPreview,
      },
      {
        label: 'Time pickers',
        description: 'Help people select and set a specific time',
        route: '/components/time-picker',
        preview: TimePickerPreview,
      },
    ],
  },
  {
    title: 'Loading & progress',
    items: [
      {
        label: 'Loading indicator',
        description: 'Show progress for a short wait time',
        route: '/components/loading-indicator',
        preview: LoadingIndicatorPreview,
      },
      {
        label: 'Progress indicators',
        description: 'Show the status of a process in real time',
        route: '/components/progress-indicators',
        preview: ProgressIndicatorPreview,
      },
    ],
  },
  {
    title: 'Navigation',
    items: [
      {
        label: 'Navigation bar',
        description: 'Switch between views on smaller devices',
        route: '/components/navigation-bar',
        preview: NavigationBarPreview,
      },
      {
        label: 'Navigation drawer',
        description: 'Switch between views on larger devices',
        route: '/components/navigation-drawer',
        preview: NavigationDrawerPreview,
      },
      {
        label: 'Navigation rail',
        description: 'Switch between views on mid-sized devices',
        route: '/components/navigation-rail',
        preview: NavigationRailPreview,
      },
    ],
  },
  {
    title: 'Sheets',
    items: [
      {
        label: 'Bottom sheets',
        description: 'Secondary content anchored to the bottom',
        route: '/components/bottom-sheets',
        preview: BottomSheetPreview,
      },
      {
        label: 'Side sheets',
        description: 'Secondary content anchored to the side',
        route: '/components/side-sheets',
        preview: SideSheetPreview,
      },
    ],
  },
  {
    title: 'All other components',
    items: [
      {
        label: 'App bars',
        description: 'Help people navigate through a product',
        route: '/components/app-bars',
        preview: AppBarPreview,
      },
      {
        label: 'Badges',
        description: 'Show notifications, counts, or status info',
        route: '/components/badges',
        preview: BadgePreview,
      },
      {
        label: 'Cards',
        description: 'Display content and actions about a single subject',
        route: '/components/cards',
        preview: CardPreview,
      },
      {
        label: 'Carousel',
        description: 'A collection of items scrolled on and off screen',
        route: '/components/carousel',
        preview: CarouselPreview,
      },
      {
        label: 'Checkbox',
        description: 'Select one or more items from a list',
        route: '/components/checkbox',
        preview: CheckboxPreview,
      },
      {
        label: 'Chips',
        description: 'Enter info, make selections, filter, or trigger actions',
        route: '/components/chips',
        preview: ChipsPreview,
      },
      {
        label: 'Dialogs',
        description: 'Provide important prompts in a user flow',
        route: '/components/dialog',
        preview: DialogPreview,
      },
      {
        label: 'Divider',
        description: 'Thin lines that group content in lists or containers',
        route: '/components/divider',
        preview: DividerPreview,
      },
      {
        label: 'Lists',
        description: 'Continuous, vertical indexes of text and images',
        route: '/components/lists',
        preview: ListPreview,
      },
      {
        label: 'Menus',
        description: 'Display a list of choices on a temporary surface',
        route: '/components/menus',
        preview: MenuPreview,
      },
      {
        label: 'Radio button',
        description: 'Select one option from a set of options',
        route: '/components/radio-button',
        preview: RadioButtonPreview,
      },
      {
        label: 'Search',
        description: 'Enter a keyword or phrase to get relevant information',
        route: '/components/search',
        preview: SearchPreview,
      },
      {
        label: 'Sliders',
        description: 'Make selections from a range of values',
        route: '/components/slider',
        preview: SliderPreview,
      },
      {
        label: 'Snackbar',
        description: 'Show short updates about app processes',
        route: '/components/snackbar',
        preview: SnackbarPreview,
      },
      {
        label: 'Switch',
        description: 'Toggle the selection of an item on and off',
        route: '/components/switch',
        preview: SwitchPreview,
      },
      {
        label: 'Tabs',
        description: 'Organize content across different screens and views',
        route: '/components/tabs',
        preview: TabsPreview,
      },
      {
        label: 'Text fields',
        description: 'Let users enter text into a UI',
        route: '/components/text-field',
        preview: TextFieldPreview,
      },
      {
        label: 'Toolbars',
        description: 'Display frequently used actions for the current page',
        route: '/components/toolbars',
        preview: ToolbarPreview,
      },
      {
        label: 'Tooltips',
        description: 'Display brief labels or messages',
        route: '/components/tooltip',
        preview: TooltipPreview,
      },
    ],
  },
];

// ---------------------------------------------------------------------------

function ComponentCard({ item }: { item: ComponentItem }) {
  const router = useRouter();
  const implemented = !!item.route;
  const Preview = item.preview;

  return (
    <Card
      style={styles.componentCard}
      variant="elevated"
      disabled={!implemented}
      onPress={item.route ? () => router.push(item.route!) : undefined}
    >
      <PreviewFrame>
        <Preview />
      </PreviewFrame>
      <View style={styles.cardBody}>
        <Text variant="headline" size="small" style={!implemented ? styles.labelDisabled : undefined} numberOfLines={1}>
          {item.label}
        </Text>
        <Text variant="body" size="medium" style={styles.cardDescription} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
    </Card>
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
        {SECTIONS.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text variant="display" size="small" style={styles.sectionTitle}>
              {section.title}
            </Text>
            <View style={styles.sectionContent}>
              {section.items.map((item) => (
                <ComponentCard key={item.label} item={item} />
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
  sectionContent: {
    gap: theme.spacing[150],
    flexDirection: {
      compact: 'column',
      medium: 'row',
    },
    flexWrap: {
      medium: 'wrap',
    },
  },

  // Individual card
  componentCard: {
    width: {
      compact: '100%',
      medium: '48%',
      large: '31%',
    },
    flexGrow: {
      medium: 1,
    },
  },
  cardBody: {
    padding: theme.spacing[300],
    gap: theme.spacing[50],
  },
  cardDescription: {
    color: theme.scheme.onSurfaceVariant,
  },
  labelDisabled: {
    color: theme.scheme.onSurfaceVariant,
  },
}));
