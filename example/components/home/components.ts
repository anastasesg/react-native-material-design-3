import type { ComponentType } from 'react';
import type { MaterialSymbol } from 'react-native-material-design-3/ui/icon';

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
import { LoadingIndicatorPreview, ProgressIndicatorPreview } from '@/components/home/progress-previews';
import {
  CheckboxPreview,
  ChipsPreview,
  RadioButtonPreview,
  SliderPreview,
  SwitchPreview,
} from '@/components/home/selection-previews';
import { BottomSheetPreview, SideSheetPreview } from '@/components/home/sheet-previews';

/** The sections of the component list, in the order of the m3.material.io components page. */
export const COMPONENT_SECTIONS = [
  'Buttons',
  'Date & time pickers',
  'Loading & progress',
  'Navigation',
  'Sheets',
  'All other components',
] as const;

export type ComponentSection = (typeof COMPONENT_SECTIONS)[number];

type ComponentEntry = {
  /** The basename of the screen file in `app/components/`, and its path segment under `/components/`. */
  route: string;
  label: string;
  icon: MaterialSymbol;
  section: ComponentSection;
  /** The card text on the home and the app bar subtitle on the screen. */
  description: string;
  /** The live component the home card shows, in its simplest form. */
  preview: ComponentType;
};

/** The one list of component screens. The layout, the home cards, the app bar subtitle and `check:demos` read it. */
export const COMPONENTS = [
  {
    route: 'button-groups',
    label: 'Button groups',
    icon: 'view_column',
    section: 'Buttons',
    description: 'Organize buttons and add interactions between them',
    preview: ButtonGroupPreview,
  },
  {
    route: 'buttons',
    label: 'Buttons',
    icon: 'smart_button',
    section: 'Buttons',
    description: 'Prompt most actions in a UI',
    preview: ButtonPreview,
  },
  {
    route: 'extended-fabs',
    label: 'Extended FABs',
    icon: 'add_box',
    section: 'Buttons',
    description: 'Help people take primary actions',
    preview: ExtendedFABPreview,
  },
  {
    route: 'fab-menu',
    label: 'FAB menu',
    icon: 'menu_open',
    section: 'Buttons',
    description: 'Opens from a FAB to display related actions',
    preview: FABMenuPreview,
  },
  {
    route: 'fabs',
    label: 'FABs',
    icon: 'add_circle',
    section: 'Buttons',
    description: 'Floating action buttons for primary actions',
    preview: FABPreview,
  },
  {
    route: 'icon-buttons',
    label: 'Icon buttons',
    icon: 'radio_button_checked',
    section: 'Buttons',
    description: 'Take actions with a single tap',
    preview: IconButtonPreview,
  },
  {
    route: 'split-buttons',
    label: 'Split button',
    icon: 'call_split',
    section: 'Buttons',
    description: 'Open a menu for more options related to an action',
    preview: SplitButtonPreview,
  },
  {
    route: 'date-picker',
    label: 'Date pickers',
    icon: 'calendar_today',
    section: 'Date & time pickers',
    description: 'Let people select a date or range of dates',
    preview: DatePickerPreview,
  },
  {
    route: 'time-picker',
    label: 'Time pickers',
    icon: 'schedule',
    section: 'Date & time pickers',
    description: 'Help people select and set a specific time',
    preview: TimePickerPreview,
  },
  {
    route: 'loading-indicator',
    label: 'Loading indicator',
    icon: 'progress_activity',
    section: 'Loading & progress',
    description: 'Show progress for a short wait time',
    preview: LoadingIndicatorPreview,
  },
  {
    route: 'progress-indicators',
    label: 'Progress indicators',
    icon: 'clock_loader_40',
    section: 'Loading & progress',
    description: 'Show the status of a process in real time',
    preview: ProgressIndicatorPreview,
  },
  {
    route: 'navigation-bar',
    label: 'Navigation bar',
    icon: 'bottom_navigation',
    section: 'Navigation',
    description: 'Switch between views on smaller devices',
    preview: NavigationBarPreview,
  },
  {
    route: 'navigation-drawer',
    label: 'Navigation drawer',
    icon: 'menu',
    section: 'Navigation',
    description: 'Switch between views on larger devices',
    preview: NavigationDrawerPreview,
  },
  {
    route: 'navigation-rail',
    label: 'Navigation rail',
    icon: 'side_navigation',
    section: 'Navigation',
    description: 'Switch between views on mid-sized devices',
    preview: NavigationRailPreview,
  },
  {
    route: 'bottom-sheets',
    label: 'Bottom sheets',
    icon: 'bottom_sheets',
    section: 'Sheets',
    description: 'Secondary content anchored to the bottom',
    preview: BottomSheetPreview,
  },
  {
    route: 'side-sheets',
    label: 'Side sheets',
    icon: 'side_navigation',
    section: 'Sheets',
    description: 'Secondary content anchored to the side',
    preview: SideSheetPreview,
  },
  {
    route: 'app-bars',
    label: 'App bars',
    icon: 'web_asset',
    section: 'All other components',
    description: 'Help people navigate through a product',
    preview: AppBarPreview,
  },
  {
    route: 'badges',
    label: 'Badges',
    icon: 'notifications',
    section: 'All other components',
    description: 'Show notifications, counts, or status info',
    preview: BadgePreview,
  },
  {
    route: 'cards',
    label: 'Cards',
    icon: 'cards',
    section: 'All other components',
    description: 'Display content and actions about a single subject',
    preview: CardPreview,
  },
  {
    route: 'carousel',
    label: 'Carousel',
    icon: 'view_carousel',
    section: 'All other components',
    description: 'A collection of items scrolled on and off screen',
    preview: CarouselPreview,
  },
  {
    route: 'checkbox',
    label: 'Checkbox',
    icon: 'check_box',
    section: 'All other components',
    description: 'Select one or more items from a list',
    preview: CheckboxPreview,
  },
  {
    route: 'chips',
    label: 'Chips',
    icon: 'label',
    section: 'All other components',
    description: 'Enter info, make selections, filter, or trigger actions',
    preview: ChipsPreview,
  },
  {
    route: 'dialog',
    label: 'Dialogs',
    icon: 'dialogs',
    section: 'All other components',
    description: 'Provide important prompts in a user flow',
    preview: DialogPreview,
  },
  {
    route: 'divider',
    label: 'Divider',
    icon: 'horizontal_rule',
    section: 'All other components',
    description: 'Thin lines that group content in lists or containers',
    preview: DividerPreview,
  },
  {
    route: 'lists',
    label: 'Lists',
    icon: 'list',
    section: 'All other components',
    description: 'Continuous, vertical indexes of text and images',
    preview: ListPreview,
  },
  {
    route: 'menus',
    label: 'Menus',
    icon: 'menu',
    section: 'All other components',
    description: 'Display a list of choices on a temporary surface',
    preview: MenuPreview,
  },
  {
    route: 'radio-button',
    label: 'Radio button',
    icon: 'radio_button_checked',
    section: 'All other components',
    description: 'Select one option from a set of options',
    preview: RadioButtonPreview,
  },
  {
    route: 'search',
    label: 'Search',
    icon: 'search',
    section: 'All other components',
    description: 'Enter a keyword or phrase to get relevant information',
    preview: SearchPreview,
  },
  {
    route: 'slider',
    label: 'Sliders',
    icon: 'tune',
    section: 'All other components',
    description: 'Make selections from a range of values',
    preview: SliderPreview,
  },
  {
    route: 'snackbar',
    label: 'Snackbar',
    icon: 'info',
    section: 'All other components',
    description: 'Show short updates about app processes',
    preview: SnackbarPreview,
  },
  {
    route: 'switch',
    label: 'Switch',
    icon: 'toggle_on',
    section: 'All other components',
    description: 'Toggle the selection of an item on and off',
    preview: SwitchPreview,
  },
  {
    route: 'tabs',
    label: 'Tabs',
    icon: 'tab',
    section: 'All other components',
    description: 'Organize content across different screens and views',
    preview: TabsPreview,
  },
  {
    route: 'text-field',
    label: 'Text fields',
    icon: 'text_fields',
    section: 'All other components',
    description: 'Let users enter text into a UI',
    preview: TextFieldPreview,
  },
  {
    route: 'toolbars',
    label: 'Toolbars',
    icon: 'toolbar',
    section: 'All other components',
    description: 'Display frequently used actions for the current page',
    preview: ToolbarPreview,
  },
  {
    route: 'tooltip',
    label: 'Tooltips',
    icon: 'tooltip',
    section: 'All other components',
    description: 'Display brief labels or messages',
    preview: TooltipPreview,
  },
] as const satisfies readonly ComponentEntry[];

export type RegisteredComponent = (typeof COMPONENTS)[number];
