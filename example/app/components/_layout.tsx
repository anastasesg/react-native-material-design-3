import { usePathname } from 'expo-router';
import React, { useState } from 'react';
import { useWindowDimensions } from 'react-native';
import {
  Drawer,
  DrawerAppbar,
  DrawerAppbarTitle,
  DrawerTrigger,
} from 'react-native-material-design/navigation/expo/drawer';
import { Rail, RailAppbar, RailAppbarTitle } from 'react-native-material-design/navigation/expo/rail';
import {
  AppbarActions,
  AppbarContent,
  AppbarLeading,
  AppbarRow,
  AppbarSubtitle,
} from 'react-native-material-design/ui/app-bar';
import type { MaterialSymbol } from 'react-native-material-design/ui/icon';
import { IconButton, IconButtonIcon } from 'react-native-material-design/ui/icon-button';

import { SettingsPanel } from '../../components/settings-panel';
import { EXPANDED_BREAKPOINT } from '../../constants/breakpoints';

type ScreenDef = {
  name: string;
  label: string;
  icon: MaterialSymbol;
  section?: string;
  /** Shown as the app bar subtitle on the screen. */
  description?: string;
};

const SCREENS: ScreenDef[] = [
  // Landing
  { name: 'index', label: 'Home', icon: 'home' },

  // Buttons
  {
    name: 'buttons',
    label: 'Buttons',
    icon: 'smart_button',
    section: 'Buttons',
    description: 'Prompt most actions in a UI',
  },
  {
    name: 'icon-buttons',
    label: 'Icon buttons',
    icon: 'radio_button_checked',
    section: 'Buttons',
    description: 'Help people take minor actions with one tap',
  },
  {
    name: 'split-buttons',
    label: 'Split buttons',
    icon: 'call_split',
    section: 'Buttons',
    description: 'Open a menu for more options related to an action',
  },
  {
    name: 'button-groups',
    label: 'Button groups',
    icon: 'view_column',
    section: 'Buttons',
    description: 'Organize buttons and add interactions between them',
  },
  {
    name: 'fabs',
    label: 'FABs',
    icon: 'add_circle',
    section: 'Buttons',
    description: 'Floating action buttons for primary actions',
  },
  {
    name: 'extended-fabs',
    label: 'Extended FABs',
    icon: 'add_box',
    section: 'Buttons',
    description: 'Help people take primary actions',
  },
  {
    name: 'fab-menu',
    label: 'FAB menu',
    icon: 'menu_open',
    section: 'Buttons',
    description: 'Opens from a FAB to display multiple related actions',
  },

  // Date & time pickers
  {
    name: 'date-picker',
    label: 'Date picker',
    icon: 'calendar_today',
    section: 'Date & time pickers',
    description: 'Allow people to select a date from a calendar',
  },
  {
    name: 'time-picker',
    label: 'Time picker',
    icon: 'schedule',
    section: 'Date & time pickers',
    description: 'Allow people to enter a specific time value',
  },

  // Loading & progress
  {
    name: 'loading-indicator',
    label: 'Loading indicator',
    icon: 'progress_activity',
    section: 'Loading & progress',
    description: 'Show progress for a short wait time',
  },
  {
    name: 'progress-indicators',
    label: 'Progress indicators',
    icon: 'clock_loader_40',
    section: 'Loading & progress',
    description: 'Show the status of a process in real time',
  },

  // Navigation
  {
    name: 'navigation-bar',
    label: 'Navigation bar',
    icon: 'bottom_navigation',
    section: 'Navigation',
    description: 'Navigation bars let people switch between UI views on smaller devices',
  },
  {
    name: 'navigation-drawer',
    label: 'Navigation drawer',
    icon: 'menu',
    section: 'Navigation',
    description: 'Navigation drawers let people switch between UI views on larger devices',
  },
  {
    name: 'navigation-rail',
    label: 'Navigation rail',
    icon: 'side_navigation',
    section: 'Navigation',
    description: 'Navigation rails let people switch between UI views on mid-sized devices',
  },

  // Sheets
  {
    name: 'bottom-sheets',
    label: 'Bottom sheets',
    icon: 'bottom_sheets',
    section: 'Sheets',
    description: 'Show secondary content anchored to the bottom of the screen',
  },
  {
    name: 'side-sheets',
    label: 'Side sheets',
    icon: 'side_navigation',
    section: 'Sheets',
    description: 'Show secondary content anchored to the side of the screen',
  },

  // All other
  {
    name: 'app-bars',
    label: 'App bars',
    icon: 'web_asset',
    section: 'All other',
    description: 'Display labels and navigation controls at the top of the page',
  },
  {
    name: 'badges',
    label: 'Badges',
    icon: 'notifications',
    section: 'All other',
    description: 'Show notifications, counts, or status info',
  },
  {
    name: 'cards',
    label: 'Cards',
    icon: 'cards',
    section: 'All other',
    description: 'Display content and actions about a single subject',
  },
  {
    name: 'carousel',
    label: 'Carousel',
    icon: 'view_carousel',
    section: 'All other',
    description: 'Show a collection of items that can be scrolled on and off screen',
  },
  {
    name: 'checkbox',
    label: 'Checkbox',
    icon: 'check_box',
    section: 'All other',
    description: 'Select one or more items from a list, or turn an item on or off',
  },
  {
    name: 'chips',
    label: 'Chips',
    icon: 'label',
    section: 'All other',
    description: 'Enter info, make selections, filter, or trigger actions',
  },
  {
    name: 'dialog',
    label: 'Dialogs',
    icon: 'dialogs',
    section: 'All other',
    description: 'Provide important prompts in a user flow',
  },
  {
    name: 'divider',
    label: 'Divider',
    icon: 'horizontal_rule',
    section: 'All other',
    description: 'Thin lines that group content in lists or containers',
  },
  {
    name: 'lists',
    label: 'Lists',
    icon: 'list',
    section: 'All other',
    description: 'Continuous, vertical indexes of text and images',
  },
  {
    name: 'menus',
    label: 'Menus',
    icon: 'menu',
    section: 'All other',
    description: 'Display a list of choices on a temporary surface',
  },
  {
    name: 'radio-button',
    label: 'Radio button',
    icon: 'radio_button_checked',
    section: 'All other',
    description: 'Select one option from a set of options',
  },
  {
    name: 'search',
    label: 'Search',
    icon: 'search',
    section: 'All other',
    description: 'Search allows users to enter a keyword or phrase to find relevant content',
  },
  {
    name: 'slider',
    label: 'Sliders',
    icon: 'tune',
    section: 'All other',
    description: 'Let users make selections from a range of values',
  },
  {
    name: 'snackbar',
    label: 'Snackbar',
    icon: 'info',
    section: 'All other',
    description: 'Show short updates about app processes at the bottom of the screen',
  },
  {
    name: 'switch',
    label: 'Switch',
    icon: 'toggle_on',
    section: 'All other',
    description: 'Toggle the selection of an item on or off',
  },
  {
    name: 'tabs',
    label: 'Tabs',
    icon: 'tab',
    section: 'All other',
    description: 'Organize content across different screens and views',
  },
  {
    name: 'text-field',
    label: 'Text fields',
    icon: 'text_fields',
    section: 'All other',
    description: 'Text fields let users enter text into a UI',
  },
  {
    name: 'toolbars',
    label: 'Toolbars',
    icon: 'toolbar',
    section: 'All other',
    description: 'Display frequently used actions for the current page',
  },
  {
    name: 'tooltip',
    label: 'Tooltips',
    icon: 'tooltip',
    section: 'All other',
    description: 'Display brief labels or messages',
  },
];

/** The navigators' title components know only the screen label, so the subtitle is looked up by route. */
function ScreenSubtitle() {
  const pathname = usePathname();
  const description = SCREENS.find((s) => pathname === `/components/${s.name}`)?.description;

  return description ? <AppbarSubtitle>{description}</AppbarSubtitle> : null;
}

function DrawerLayout({ onOpenSettings }: { onOpenSettings: () => void }) {
  return (
    <Drawer
      appbar={
        <DrawerAppbar variant="medium-flexible">
          <AppbarRow>
            <AppbarLeading>
              <DrawerTrigger asChild>
                <IconButton accessibilityLabel="Menu">
                  <IconButtonIcon name="menu" />
                </IconButton>
              </DrawerTrigger>
            </AppbarLeading>
            <AppbarActions>
              <IconButton accessibilityLabel="Search">
                <IconButtonIcon name="search" />
              </IconButton>
              <IconButton accessibilityLabel="Settings" onPress={onOpenSettings}>
                <IconButtonIcon name="settings" />
              </IconButton>
            </AppbarActions>
          </AppbarRow>
          <AppbarContent>
            <DrawerAppbarTitle />
            <ScreenSubtitle />
          </AppbarContent>
        </DrawerAppbar>
      }
    >
      {SCREENS.map((s) => (
        <Drawer.Screen
          key={s.name}
          name={s.name}
          options={{ drawerLabel: s.label, drawerIcon: s.icon, drawerSection: s.section }}
        />
      ))}
    </Drawer>
  );
}

function RailLayout({ onOpenSettings }: { onOpenSettings: () => void }) {
  return (
    <Rail
      mode="standard"
      appbar={
        <RailAppbar variant="medium-flexible">
          <AppbarRow>
            <AppbarActions>
              <IconButton accessibilityLabel="Search">
                <IconButtonIcon name="search" />
              </IconButton>
              <IconButton accessibilityLabel="Settings" onPress={onOpenSettings}>
                <IconButtonIcon name="settings" />
              </IconButton>
            </AppbarActions>
          </AppbarRow>
          <AppbarContent>
            <RailAppbarTitle />
            <ScreenSubtitle />
          </AppbarContent>
        </RailAppbar>
      }
    >
      {SCREENS.map((s) => (
        <Rail.Screen
          key={s.name}
          name={s.name}
          options={{ railLabel: s.label, railIcon: s.icon, railSection: s.section }}
        />
      ))}
    </Rail>
  );
}

export default function ComponentsLayout() {
  const { width } = useWindowDimensions();
  const useRailLayout = width >= EXPANDED_BREAKPOINT;
  const [settingsOpen, setSettingsOpen] = useState(false);
  const openSettings = React.useCallback(() => setSettingsOpen(true), []);

  return (
    <>
      {useRailLayout ? <RailLayout onOpenSettings={openSettings} /> : <DrawerLayout onOpenSettings={openSettings} />}
      <SettingsPanel open={settingsOpen} onOpenChange={setSettingsOpen} />
    </>
  );
}
