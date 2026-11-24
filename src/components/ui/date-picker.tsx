/// Material Design Date Pickers
/// Overview: https://m3.material.io/components/date-pickers/overview
/// Specs: https://m3.material.io/components/date-pickers/specs
/// Guidelines: https://m3.material.io/components/date-pickers/guidelines
/// Accessibility: https://m3.material.io/components/date-pickers/accessibility

import React from 'react';
import type { Insets, ScrollViewInstance, StyleProp, ViewProps, ViewStyle } from 'react-native';
import { ScrollView, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Overlay, OverlayCard } from '@/components/custom/overlay';
import { Pressable, type PressableProps, type TapEvent } from '@/components/custom/pressable';
import { StateLayer } from '@/components/custom/state-layer';
import { Surface } from '@/components/custom/surface';
import { Divider } from '@/components/ui/divider';
import { Icon } from '@/components/ui/icon';
import { IconButton, IconButtonIcon } from '@/components/ui/icon-button';
import { Text, type TextProps } from '@/components/ui/text';
import { useControllableState } from '@/hooks/use-controllable-state';
import type { Scheme } from '@/theme/scheme';
import { createComponentContext } from '@/utilities/create-component-context';
import { type ComponentDefaults, Defaults } from '@/utilities/defaults';
import { Slot } from '@/utilities/slot';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** The panel the body shows: the month's days, or the years to jump to. */
type DatePickerPanel = 'calendar' | 'year';

type DatePickerProps = {
  /**
   * Controlled open state. When provided, the consumer owns it and updates it through `onOpenChange`.
   * Omit it to leave the picker uncontrolled, opened by a `DatePickerTrigger`.
   */
  open?: boolean;

  /**
   * Initial open state of an uncontrolled picker.
   * @default false
   */
  defaultOpen?: boolean;

  /** Called with the next open state: a trigger, a close or confirm part, the scrim and the hardware back button all use it. */
  onOpenChange?: (open: boolean) => void;

  /**
   * Controlled date. When provided, the consumer owns it and updates it through `onValueChange`, which runs
   * when the person confirms. Omit it to leave the picker uncontrolled.
   */
  value?: Date;

  /** Initial date of an uncontrolled picker. The calendar opens on today when there is none. */
  defaultValue?: Date;

  /** Called with the chosen date when the person confirms, and only when it changed. Cancel and the scrim never call it. */
  onValueChange?: (date: Date) => void;

  /** The earliest date that can be chosen. A day before it is shown disabled, and the year grid starts at its year. */
  minimumDate?: Date;

  /** The latest date that can be chosen. A day after it is shown disabled, and the year grid ends at its year. */
  maximumDate?: Date;

  /** A `DatePickerTrigger` (anywhere under the picker) and a `DatePickerView`. */
  children?: React.ReactNode;
};

type DatePickerTriggerProps = PressableProps & {
  /**
   * Renders the one child as the trigger, with the press and `aria-expanded` merged into it, instead of a
   * `Pressable` around the children. The child must spread its unknown props onto its root, as `Button`
   * and `IconButton` do.
   * @default false
   */
  asChild?: boolean;
};

type DatePickerCloseProps = PressableProps & {
  /**
   * Renders the one child as the cancel button, with the press merged into it, instead of a `Pressable`
   * around the children. The child must spread its unknown props onto its root, as `Button` and
   * `IconButton` do.
   * @default false
   */
  asChild?: boolean;
};

type DatePickerConfirmProps = PressableProps & {
  /**
   * Renders the one child as the confirm button, with the press merged into it, instead of a `Pressable`
   * around the children. The child must spread its unknown props onto its root, as `Button` and
   * `IconButton` do.
   * @default false
   */
  asChild?: boolean;
};

type DatePickerViewProps = {
  /**
   * Names the picker for a screen reader.
   * @default 'Date picker'
   */
  accessibilityLabel?: string;

  /** Style applied to the container for background, padding and layout. Its size and corners are the spec's. */
  style?: StyleProp<ViewStyle>;

  /**
   * Accessibility label of the scrim, which is a button that closes the picker.
   * @default 'Close date picker'
   */
  scrimLabel?: string;

  /** The picker's parts, rendered in the order written. */
  children?: React.ReactNode;
};

type DatePickerHeaderProps = ViewProps;

type DatePickerSupportingTextProps = Omit<TextProps, 'variant' | 'size'>;

type DatePickerHeadlineProps = Omit<TextProps, 'variant' | 'size'>;

type DatePickerDividerProps = {
  /** Style applied to the divider. */
  style?: StyleProp<ViewStyle>;
};

type DatePickerBodyProps = ViewProps;

type DatePickerNavProps = ViewProps & {
  /**
   * Accessibility label of the previous month button.
   * @default 'Previous month'
   */
  previousLabel?: string;

  /**
   * Accessibility label of the next month button.
   * @default 'Next month'
   */
  nextLabel?: string;
};

type DatePickerWeekdaysProps = ViewProps;

type DatePickerGridProps = ViewProps;

type DatePickerActionsProps = ViewProps;

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

/** What `DatePicker` shares with its trigger, its close and confirm parts, and its view. */
type DatePickerContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  /** The confirmed date, or `undefined` until one is. */
  value: Date | undefined;
  setValue: (date: Date) => void;
  minimumDate: Date | undefined;
  maximumDate: Date | undefined;
};

const [DatePickerProvider, useDatePicker] = createComponentContext<DatePickerContextValue>('DatePicker');

/** What the open view shares with its parts. It mounts on every open, so it starts from the confirmed date each time. */
type DatePickerViewContextValue = {
  today: Date;
  /** The date chosen so far, which OK confirms. */
  draft: Date;
  /** The month shown. */
  viewYear: number;
  viewMonth: number;
  panel: DatePickerPanel;
  selectDate: (date: Date) => void;
  goToPreviousMonth: () => void;
  goToNextMonth: () => void;
  togglePanel: () => void;
  selectYear: (year: number) => void;
};

const [DatePickerViewProvider, useDatePickerView] =
  createComponentContext<DatePickerViewContextValue>('DatePickerView');

// ---------------------------------------------------------------------------
// Constants (md.comp.date-picker.modal.*)
// ---------------------------------------------------------------------------

/** md.comp.date-picker.modal.container.width and .height. */
const CONTAINER_WIDTH = 360;
const CONTAINER_HEIGHT = 524;
/** The picker keeps this far from the window edge, so a window narrower than the container still fits it. */
const CONTAINER_INSET = 24;

/** md.comp.date-picker.modal.header.container.height. */
const HEADER_HEIGHT = 120;
const HEADER_PADDING_HORIZONTAL = 24;
const HEADER_PADDING_TOP = 16;
const HEADER_PADDING_BOTTOM = 12;
const SUPPORTING_TEXT_GAP = 24;

/** md.comp.date-picker.modal.date.container.width and .height. */
const DATE_CELL_SIZE = 40;
/** Height of a row of dates. Six rows of it fit the container under the header and the weekdays. */
const DATE_ROW_HEIGHT = 42;
/** md.comp.date-picker.modal.year-selection.year.container.width and .height. */
const YEAR_CELL_WIDTH = 72;
const YEAR_CELL_HEIGHT = 36;
/** md.comp.date-picker.modal.date.today.container.outline.width. */
const TODAY_OUTLINE_WIDTH = 1;

const BODY_PADDING_HORIZONTAL = 12;
const BODY_PADDING_TOP = 16;
const NAV_ROW_HEIGHT = 40;
const WEEKDAY_ROW_HEIGHT = 32;

/** Seven columns of equal width, so the grid fits a window narrower than the container. */
const DAY_COLUMN_WIDTH = '14.2857%';
const YEAR_COLUMN_WIDTH = '33.3333%';
const YEAR_GRID_PADDING = 12;
const YEAR_ROW_GAP = 8;

/**
 * The menu button has no modal tokens. These are the docked picker's: md.comp.date-picker.docked.menu-button
 * has a 40dp container, `label-large` text and an 18dp icon, all `onSurfaceVariant`.
 */
const MENU_BUTTON_HEIGHT = 40;
const MENU_BUTTON_ICON_SIZE = 18;

// Layout kept from the legacy picker. The spec draws its measurements as diagrams, so there are no tokens for them.
const MENU_BUTTON_GAP = 4;
const MENU_BUTTON_PADDING_LEFT = 12;
const MENU_BUTTON_PADDING_RIGHT = 8;
const ACTIONS_PADDING_HORIZONTAL = 12;
const ACTIONS_PADDING_VERTICAL = 8;
const ACTIONS_GAP = 8;

/** The year grid scrolls to this far above the shown year's row, so the years around it are visible. */
const YEAR_SCROLL_LEAD = 100;

/** The year grid reaches this far back and ahead of the current year when there is no minimum or maximum. */
const YEAR_RANGE_PAST = 100;
const YEAR_RANGE_FUTURE = 50;

/** Touch target of 48dp around the 40dp date cell and the 36dp year cell. */
const CELL_HIT_SLOP: Record<CellSize, Insets> = {
  date: { top: 4, bottom: 4, left: 4, right: 4 },
  year: { top: 6, bottom: 6 },
};

const WEEKDAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SHORT_WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const SHORT_MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Cells are 7 columns by 6 rows, so the grid keeps one height whatever the month. */
const GRID_CELLS = 42;

// The action row holds text buttons. Set on the row, not on the root, so a consumer's buttons elsewhere keep
// their own look. A prop on a button still wins. Module-level constants, so nothing is allocated per render.
const ACTIONS_DEFAULTS: Partial<ComponentDefaults> = { button: { variant: 'text' } };
// Icon buttons are standard ones: the previous and next month buttons, and an edit button the consumer places
// in the header, as the spec draws it.
const ICON_BUTTON_DEFAULTS: Partial<ComponentDefaults> = { iconButton: { variant: 'standard' } };

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** The days of a month as numbers, with a `null` for each empty cell before the first of the month. */
function getMonthCells(year: number, month: number): (number | null)[] {
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(day);
  while (cells.length < GRID_CELLS) cells.push(null);
  return cells;
}

function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/** Whether a date is inside the bounds, compared by day so the time of day never decides. */
function isDateInRange(date: Date, min?: Date, max?: Date): boolean {
  if (min && date < new Date(min.getFullYear(), min.getMonth(), min.getDate())) return false;
  if (max && date > new Date(max.getFullYear(), max.getMonth(), max.getDate())) return false;
  return true;
}

/** The date, or the nearest bound when it is outside them, so a picker never opens on a disabled day. */
function clampToRange(date: Date, min?: Date, max?: Date): Date {
  if (min) {
    const minDay = new Date(min.getFullYear(), min.getMonth(), min.getDate());
    if (date < minDay) return minDay;
  }
  if (max) {
    const maxDay = new Date(max.getFullYear(), max.getMonth(), max.getDate());
    if (date > maxDay) return maxDay;
  }
  return date;
}

/** "Wed, Aug 17": the headline of the header. */
function formatHeadlineDate(date: Date): string {
  return `${SHORT_WEEKDAY_NAMES[date.getDay()]}, ${SHORT_MONTH_NAMES[date.getMonth()]} ${date.getDate()}`;
}

/** "Wednesday, August 17, 2022": what a screen reader says for a date, with the year and the month, not the day alone. */
function formatFullDate(date: Date): string {
  return `${WEEKDAY_NAMES[date.getDay()]}, ${MONTH_NAMES[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

// ---------------------------------------------------------------------------
// DatePicker
// ---------------------------------------------------------------------------

/**
 * **M3 Date picker** (modal, single date). Owns the open state and the confirmed date, and shares them with
 * its parts. It renders no UI itself.
 *
 * Put a `DatePickerTrigger` (optional) and a `DatePickerView` inside it, side by side. The trigger stays in
 * the page, and the view is the overlay that opens. Without a trigger, control it with `open` and
 * `onOpenChange`. The view starts from the confirmed date on every open, and `onValueChange` runs when the
 * person confirms.
 *
 * @example
 * ```tsx
 * <DatePicker value={date} onValueChange={setDate}>
 *   <DatePickerTrigger asChild>
 *     <Button><ButtonLabel>Pick a date</ButtonLabel></Button>
 *   </DatePickerTrigger>
 *   <DatePickerView>
 *     <DatePickerHeader>
 *       <DatePickerSupportingText>Select date</DatePickerSupportingText>
 *       <DatePickerHeadline />
 *     </DatePickerHeader>
 *     <DatePickerDivider />
 *     <DatePickerBody>
 *       <DatePickerNav />
 *       <DatePickerWeekdays />
 *       <DatePickerGrid />
 *     </DatePickerBody>
 *     <DatePickerActions>
 *       <DatePickerClose asChild><Button><ButtonLabel>Cancel</ButtonLabel></Button></DatePickerClose>
 *       <DatePickerConfirm asChild><Button><ButtonLabel>OK</ButtonLabel></Button></DatePickerConfirm>
 *     </DatePickerActions>
 *   </DatePickerView>
 * </DatePicker>
 * ```
 */
function DatePicker({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  value: valueProp,
  defaultValue,
  onValueChange,
  minimumDate,
  maximumDate,
  children,
}: DatePickerProps) {
  if (__DEV__ && minimumDate && maximumDate && minimumDate > maximumDate) {
    console.warn('DatePicker: "minimumDate" is after "maximumDate", so no date can be chosen.');
  }
  if (__DEV__ && valueProp && !isDateInRange(valueProp, minimumDate, maximumDate)) {
    console.warn('DatePicker: "value" is outside "minimumDate" and "maximumDate".');
  }

  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const [value, setValue] = useControllableState<Date | undefined>({
    value: valueProp,
    defaultValue,
    onChange: (next) => {
      if (next) onValueChange?.(next);
    },
  });

  const ctx = React.useMemo<DatePickerContextValue>(
    () => ({ open, setOpen, value, setValue, minimumDate, maximumDate }),
    [open, setOpen, value, setValue, minimumDate, maximumDate],
  );

  return <DatePickerProvider value={ctx}>{children}</DatePickerProvider>;
}

// ---------------------------------------------------------------------------
// DatePickerTrigger
// ---------------------------------------------------------------------------

/**
 * Opens the picker. With `asChild`, wrap the button that should do it; the child keeps its own
 * `accessibilityLabel`, and an `onPress` on it runs before the picker opens.
 *
 * @example
 * ```tsx
 * <DatePickerTrigger asChild>
 *   <Button><ButtonLabel>Pick a date</ButtonLabel></Button>
 * </DatePickerTrigger>
 * ```
 */
function DatePickerTrigger({ asChild = false, onPress, children, ...props }: DatePickerTriggerProps) {
  const { open, setOpen } = useDatePicker();

  const handlePress = (e: TapEvent) => {
    onPress?.(e);
    setOpen(true);
  };

  if (asChild) {
    return (
      <Slot aria-expanded={open} onPress={handlePress} {...props}>
        {children}
      </Slot>
    );
  }

  return (
    <Pressable accessibilityRole="button" aria-expanded={open} onPress={handlePress} {...props}>
      {children}
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// DatePickerClose
// ---------------------------------------------------------------------------

/**
 * Closes the picker without confirming, so the date the person chose is dropped. Wrap the cancel button
 * with `asChild`; an `onPress` on the child runs before the picker closes.
 *
 * @example
 * ```tsx
 * <DatePickerClose asChild>
 *   <Button><ButtonLabel>Cancel</ButtonLabel></Button>
 * </DatePickerClose>
 * ```
 */
function DatePickerClose({ asChild = false, onPress, children, ...props }: DatePickerCloseProps) {
  const { setOpen } = useDatePicker();

  const handlePress = (e: TapEvent) => {
    onPress?.(e);
    setOpen(false);
  };

  if (asChild) {
    return (
      <Slot onPress={handlePress} {...props}>
        {children}
      </Slot>
    );
  }

  return (
    <Pressable accessibilityRole="button" onPress={handlePress} {...props}>
      {children}
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// DatePickerConfirm
// ---------------------------------------------------------------------------

/**
 * Confirms the date the person chose, calls `onValueChange` with it when it changed, and closes the picker.
 * Wrap the OK button with `asChild`; an `onPress` on the child runs first.
 *
 * @example
 * ```tsx
 * <DatePickerConfirm asChild>
 *   <Button><ButtonLabel>OK</ButtonLabel></Button>
 * </DatePickerConfirm>
 * ```
 */
function DatePickerConfirm({ asChild = false, onPress, children, ...props }: DatePickerConfirmProps) {
  const { setOpen, value, setValue } = useDatePicker();
  const { draft } = useDatePickerView();

  const handlePress = (e: TapEvent) => {
    onPress?.(e);
    // A `Date` is compared by identity, so compare by day: choosing the confirmed day again changes nothing.
    if (!value || !isSameDay(value, draft)) setValue(draft);
    setOpen(false);
  };

  if (asChild) {
    return (
      <Slot onPress={handlePress} {...props}>
        {children}
      </Slot>
    );
  }

  return (
    <Pressable accessibilityRole="button" onPress={handlePress} {...props}>
      {children}
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// DatePickerView
// ---------------------------------------------------------------------------

/**
 * The overlay that opens: the scrim and the 360×524dp container. It renders nothing while the picker is
 * closed, and stays until the close animation ends. A scrim press and the hardware back button close it
 * without confirming.
 *
 * The parts render where they are written, so write them in the order they should appear.
 */
function DatePickerView({
  accessibilityLabel = 'Date picker',
  style,
  scrimLabel = 'Close date picker',
  children,
}: DatePickerViewProps) {
  const { open, setOpen } = useDatePicker();
  const dismiss = React.useCallback(() => setOpen(false), [setOpen]);

  return (
    <Overlay open={open} onDismiss={dismiss} scrimLabel={scrimLabel}>
      <OverlayCard
        role="dialog"
        inset={CONTAINER_INSET}
        accessibilityLabel={accessibilityLabel}
        frameStyle={pickerStyles.frame}
        style={[pickerStyles.container, style]}
      >
        <DatePickerSession>{children}</DatePickerSession>
      </OverlayCard>
    </Overlay>
  );
}

// ---------------------------------------------------------------------------
// DatePickerSession (internal): the date chosen so far, which mounts with the open view
// ---------------------------------------------------------------------------

function DatePickerSession({ children }: { children?: React.ReactNode }) {
  const { value, minimumDate, maximumDate } = useDatePicker();

  // Read once per open: the overlay mounts this on every open, so it always starts from the confirmed date.
  // With none, it starts from today, or the nearest bound when today is outside them.
  const today = React.useMemo(() => new Date(), []);
  const [draft, setDraft] = React.useState(() => value ?? clampToRange(today, minimumDate, maximumDate));
  // The month shown as one number (year * 12 + month), so a step across a year is a plain increment.
  const [cursor, setCursor] = React.useState(() => draft.getFullYear() * 12 + draft.getMonth());
  const [panel, setPanel] = React.useState<DatePickerPanel>('calendar');

  const selectDate = React.useCallback((date: Date) => setDraft(date), []);
  const goToPreviousMonth = React.useCallback(() => setCursor((prev) => prev - 1), []);
  const goToNextMonth = React.useCallback(() => setCursor((prev) => prev + 1), []);
  const togglePanel = React.useCallback(() => setPanel((prev) => (prev === 'year' ? 'calendar' : 'year')), []);
  const selectYear = React.useCallback((year: number) => {
    setCursor((prev) => year * 12 + (prev % 12));
    setPanel('calendar');
  }, []);

  const viewYear = Math.floor(cursor / 12);
  const viewMonth = cursor % 12;

  const ctx = React.useMemo<DatePickerViewContextValue>(
    () => ({
      today,
      draft,
      viewYear,
      viewMonth,
      panel,
      selectDate,
      goToPreviousMonth,
      goToNextMonth,
      togglePanel,
      selectYear,
    }),
    [today, draft, viewYear, viewMonth, panel, selectDate, goToPreviousMonth, goToNextMonth, togglePanel, selectYear],
  );

  return <DatePickerViewProvider value={ctx}>{children}</DatePickerViewProvider>;
}

// ---------------------------------------------------------------------------
// DatePickerHeader
// ---------------------------------------------------------------------------

/**
 * The 120dp header: the supporting text above the headline. An icon button placed in it is a standard one
 * unless a prop says otherwise.
 */
function DatePickerHeader({ style, children, ...props }: DatePickerHeaderProps) {
  return (
    <Defaults value={ICON_BUTTON_DEFAULTS}>
      <View style={[pickerStyles.header, style]} {...props}>
        {children}
      </View>
    </Defaults>
  );
}

// ---------------------------------------------------------------------------
// DatePickerSupportingText
// ---------------------------------------------------------------------------

/** The small text above the headline ("Select date"): `label-large` in `onSurfaceVariant`. */
function DatePickerSupportingText({ style, ...props }: DatePickerSupportingTextProps) {
  return <Text variant="label" size="large" style={[pickerStyles.supportingText, style]} {...props} />;
}

// ---------------------------------------------------------------------------
// DatePickerHeadline
// ---------------------------------------------------------------------------

/**
 * The headline of the header: `headline-large` in `onSurfaceVariant`. It shows the date chosen so far
 * ("Wed, Aug 17") unless it has children.
 */
function DatePickerHeadline({ style, children, ...props }: DatePickerHeadlineProps) {
  const { draft } = useDatePickerView();
  return (
    <Text variant="headline" size="large" style={[pickerStyles.headline, style]} {...props}>
      {children ?? formatHeadlineDate(draft)}
    </Text>
  );
}

// ---------------------------------------------------------------------------
// DatePickerDivider
// ---------------------------------------------------------------------------

/** A 1dp divider in `outlineVariant`, between the header and the body. */
function DatePickerDivider({ style }: DatePickerDividerProps) {
  return <Divider style={style} />;
}

// ---------------------------------------------------------------------------
// DatePickerBody
// ---------------------------------------------------------------------------

/** The padded area under the header that holds the navigation, the weekdays and the grid. */
function DatePickerBody({ style, children, ...props }: DatePickerBodyProps) {
  return (
    <View style={[pickerStyles.body, style]} {...props}>
      {children}
    </View>
  );
}

// ---------------------------------------------------------------------------
// DatePickerNav
// ---------------------------------------------------------------------------

/**
 * The navigation row: the month and year button, which switches the grid to the years, and the previous
 * and next month buttons. The year view shows only the menu button.
 */
function DatePickerNav({
  previousLabel = 'Previous month',
  nextLabel = 'Next month',
  style,
  ...props
}: DatePickerNavProps) {
  const { viewYear, viewMonth, panel, goToPreviousMonth, goToNextMonth, togglePanel } = useDatePickerView();

  return (
    <View style={[pickerStyles.nav, style]} {...props}>
      <MenuButton expanded={panel === 'year'} onPress={togglePanel}>
        {`${MONTH_NAMES[viewMonth]} ${viewYear}`}
      </MenuButton>
      {panel === 'calendar' && (
        <Defaults value={ICON_BUTTON_DEFAULTS}>
          <View style={pickerStyles.navButtons}>
            <IconButton onPress={goToPreviousMonth} accessibilityLabel={previousLabel}>
              <IconButtonIcon name="chevron_left" />
            </IconButton>
            <IconButton onPress={goToNextMonth} accessibilityLabel={nextLabel}>
              <IconButtonIcon name="chevron_right" />
            </IconButton>
          </View>
        </Defaults>
      )}
    </View>
  );
}

// ---------------------------------------------------------------------------
// MenuButton (internal)
// ---------------------------------------------------------------------------

type MenuButtonProps = {
  /** The month and year, which also names the button for a screen reader. */
  children: string;
  /** Whether the menu it opens (the year grid) is showing. */
  expanded: boolean;
  onPress: () => void;
};

/**
 * The month and year button. It is not a `Button`: the spec draws it in `onSurfaceVariant` with a trailing
 * 18dp arrow, where a text `Button` is `primary` with the icon before its label.
 */
function MenuButton({ children, expanded, onPress }: MenuButtonProps) {
  return (
    <Pressable onPress={onPress} hitSlop={4} accessibilityRole="button" aria-expanded={expanded}>
      <Surface shape="full" style={pickerStyles.menuButton}>
        <StateLayer color="onSurfaceVariant" />
        <Text variant="label" size="large" style={pickerStyles.menuButtonLabel}>
          {children}
        </Text>
        <Icon
          name={expanded ? 'arrow_drop_up' : 'arrow_drop_down'}
          size={MENU_BUTTON_ICON_SIZE}
          style={pickerStyles.menuButtonIcon}
          importantForAccessibility="no"
          accessibilityElementsHidden
        />
      </Surface>
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// DatePickerWeekdays
// ---------------------------------------------------------------------------

/** The row of weekday letters above the dates. It renders nothing in the year view. */
function DatePickerWeekdays({ style, ...props }: DatePickerWeekdaysProps) {
  const { panel } = useDatePickerView();
  if (panel !== 'calendar') return null;

  return (
    <View style={[pickerStyles.weekdays, style]} {...props}>
      {WEEKDAY_LABELS.map((label, index) => (
        // Letters repeat (S, T), so the index is the key. The list never changes.
        <View key={index} style={pickerStyles.weekday} role="columnheader" accessibilityLabel={WEEKDAY_NAMES[index]}>
          <Text variant="body" size="large" style={pickerStyles.weekdayLabel}>
            {label}
          </Text>
        </View>
      ))}
    </View>
  );
}

// ---------------------------------------------------------------------------
// DatePickerGrid
// ---------------------------------------------------------------------------

/**
 * The 6×7 grid of dates, or the scrolling grid of years when the month button has switched to the year view.
 * A day outside the minimum and maximum is disabled.
 */
function DatePickerGrid({ style, ...props }: DatePickerGridProps) {
  const { panel } = useDatePickerView();
  return panel === 'year' ? <YearGrid style={style} {...props} /> : <DateGrid style={style} {...props} />;
}

function DateGrid({ style, ...props }: ViewProps) {
  const { viewYear, viewMonth, draft, today, selectDate } = useDatePickerView();
  const { minimumDate, maximumDate } = useDatePicker();
  const cells = React.useMemo(() => getMonthCells(viewYear, viewMonth), [viewYear, viewMonth]);

  const handleSelect = React.useCallback((day: number) => selectDate(new Date(viewYear, viewMonth, day)), [
    selectDate,
    viewYear,
    viewMonth,
  ]);

  return (
    <View style={[pickerStyles.dateGrid, style]} role="grid" {...props}>
      {cells.map((day, index) => {
        if (day === null) return <View key={`empty-${index}`} style={pickerStyles.dateSlot} />;

        const date = new Date(viewYear, viewMonth, day);
        const isToday = isSameDay(date, today);
        return (
          <View key={`day-${day}`} style={pickerStyles.dateSlot}>
            <SelectableCell
              size="date"
              value={day}
              selected={isSameDay(date, draft)}
              current={isToday}
              disabled={!isDateInRange(date, minimumDate, maximumDate)}
              accessibilityLabel={isToday ? `Today, ${formatFullDate(date)}` : formatFullDate(date)}
              onSelect={handleSelect}
            >
              {day}
            </SelectableCell>
          </View>
        );
      })}
    </View>
  );
}

function YearGrid({ style, ...props }: ViewProps) {
  const { viewYear, today, selectYear } = useDatePickerView();
  const { minimumDate, maximumDate } = useDatePicker();
  const scrollRef = React.useRef<ScrollViewInstance>(null);

  const currentYear = today.getFullYear();
  const minYear = minimumDate ? minimumDate.getFullYear() : currentYear - YEAR_RANGE_PAST;
  const maxYear = maximumDate ? maximumDate.getFullYear() : currentYear + YEAR_RANGE_FUTURE;
  const years = React.useMemo(
    () => Array.from({ length: Math.max(0, maxYear - minYear + 1) }, (_, i) => minYear + i),
    [minYear, maxYear],
  );

  // Open scrolled to the shown year, a little below the top so its neighbours are visible.
  React.useEffect(() => {
    const index = years.indexOf(viewYear);
    if (index < 0) return;
    const row = Math.floor(index / 3);
    const y = Math.max(0, row * (YEAR_CELL_HEIGHT + YEAR_ROW_GAP) - YEAR_SCROLL_LEAD);
    const frame = requestAnimationFrame(() => scrollRef.current?.scrollTo({ y, animated: false }));
    return () => cancelAnimationFrame(frame);
  }, [years, viewYear]);

  return (
    <ScrollView
      ref={scrollRef}
      style={pickerStyles.yearScroll}
      contentContainerStyle={pickerStyles.yearContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={[pickerStyles.yearGrid, style]} role="grid" {...props}>
        {years.map((year) => (
          <View key={year} style={pickerStyles.yearSlot}>
            <SelectableCell
              size="year"
              value={year}
              selected={year === viewYear}
              current={year === currentYear}
              accessibilityLabel={`${year}`}
              onSelect={selectYear}
            >
              {year}
            </SelectableCell>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

// ---------------------------------------------------------------------------
// SelectableCell (internal): one date, or one year
// ---------------------------------------------------------------------------

type CellSize = 'date' | 'year';

type SelectableCellProps = {
  /** A date is a 40dp circle, a year a 72×36dp pill. */
  size: CellSize;
  /** What `onSelect` is called with: the day of the month, or the year. */
  value: number;
  selected: boolean;
  /** Today, or the current year: drawn outlined in `primary` while it is not selected. */
  current: boolean;
  disabled?: boolean;
  accessibilityLabel: string;
  onSelect: (value: number) => void;
  children: React.ReactNode;
};

/**
 * A date or a year in its grid: a `Pressable` around a `full`-shaped `Surface` with a state layer and a label.
 * Selected is `primary` with `onPrimary` text, and the current one is outlined in `primary`. A `value` and one
 * stable `onSelect` keep the 42 cells from re-rendering when the picker re-renders.
 */
const SelectableCell = React.memo(function ({
  size,
  value,
  selected,
  current,
  disabled = false,
  accessibilityLabel,
  onSelect,
  children,
}: SelectableCellProps) {
  const outlined = current && !selected;
  cellStyles.useVariants({ size, selected, current: outlined, disabled });

  // State layer color per spec: selected `onPrimary`, today `primary`, the rest `onSurfaceVariant`.
  const stateLayerColor: keyof Scheme = selected ? 'onPrimary' : outlined ? 'primary' : 'onSurfaceVariant';

  const handlePress = React.useCallback(() => onSelect(value), [onSelect, value]);

  return (
    <Pressable
      style={cellStyles.root}
      onPress={handlePress}
      disabled={disabled}
      hitSlop={CELL_HIT_SLOP[size]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected, disabled }}
    >
      <Surface shape="full" style={cellStyles.container}>
        <StateLayer color={stateLayerColor} />
        <Text variant="body" size="large" style={cellStyles.label}>
          {children}
        </Text>
      </Surface>
    </Pressable>
  );
});

// ---------------------------------------------------------------------------
// DatePickerActions
// ---------------------------------------------------------------------------

/**
 * The action row. Buttons in it are text buttons unless a prop says otherwise.
 *
 * Wrap the cancel button in a `DatePickerClose` and the OK button in a `DatePickerConfirm`.
 */
function DatePickerActions({ style, children, ...props }: DatePickerActionsProps) {
  return (
    <Defaults value={ACTIONS_DEFAULTS}>
      <View style={[pickerStyles.actions, style]} {...props}>
        {children}
      </View>
    </Defaults>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const pickerStyles = StyleSheet.create((theme) => ({
  // Width limit of the card's frame, through `frameStyle`: the spec's width, or the window less the inset.
  frame: {
    width: CONTAINER_WIDTH,
    maxWidth: '100%',
  },

  // Applied to the card's Surface. The card owns the corners, the elevation and the window-bound height limit.
  // md.comp.date-picker.modal.container.color.
  container: {
    height: CONTAINER_HEIGHT,
    backgroundColor: theme.scheme.surfaceContainerHigh,
  },

  header: {
    height: HEADER_HEIGHT,
    paddingHorizontal: HEADER_PADDING_HORIZONTAL,
    paddingTop: HEADER_PADDING_TOP,
    paddingBottom: HEADER_PADDING_BOTTOM,
    justifyContent: 'flex-end',
  },

  // md.comp.date-picker.modal.header.supporting-text.color.
  supportingText: {
    color: theme.scheme.onSurfaceVariant,
    marginBottom: SUPPORTING_TEXT_GAP,
  },

  // md.comp.date-picker.modal.header.headline.color.
  headline: {
    color: theme.scheme.onSurfaceVariant,
  },

  body: {
    flex: 1,
    paddingHorizontal: BODY_PADDING_HORIZONTAL,
    paddingTop: BODY_PADDING_TOP,
  },

  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: NAV_ROW_HEIGHT,
  },

  navButtons: {
    flexDirection: 'row',
  },

  menuButton: {
    height: MENU_BUTTON_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: MENU_BUTTON_GAP,
    paddingLeft: MENU_BUTTON_PADDING_LEFT,
    paddingRight: MENU_BUTTON_PADDING_RIGHT,
  },

  menuButtonLabel: {
    color: theme.scheme.onSurfaceVariant,
  },

  menuButtonIcon: {
    color: theme.scheme.onSurfaceVariant,
  },

  weekdays: {
    flexDirection: 'row',
    height: WEEKDAY_ROW_HEIGHT,
    alignItems: 'center',
  },

  weekday: {
    width: DAY_COLUMN_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // md.comp.date-picker.modal.weekdays.label-text.color.
  weekdayLabel: {
    color: theme.scheme.onSurface,
    textAlign: 'center',
  },

  dateGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  dateSlot: {
    width: DAY_COLUMN_WIDTH,
    height: DATE_ROW_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },

  yearScroll: {
    flex: 1,
  },

  yearContent: {
    padding: YEAR_GRID_PADDING,
  },

  yearGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: YEAR_ROW_GAP,
  },

  yearSlot: {
    width: YEAR_COLUMN_WIDTH,
    alignItems: 'center',
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: ACTIONS_PADDING_HORIZONTAL,
    paddingVertical: ACTIONS_PADDING_VERTICAL,
    gap: ACTIONS_GAP,
  },
}));

// A date or a year. Variants run in the order they are written, so a later one wins: selected over current
// over the size's own color.
const cellStyles = StyleSheet.create((theme) => ({
  root: {
    variants: {
      size: {
        date: { width: DATE_CELL_SIZE, height: DATE_CELL_SIZE },
        year: { width: YEAR_CELL_WIDTH, height: YEAR_CELL_HEIGHT },
      },
    },
  },

  container: {
    alignItems: 'center',
    justifyContent: 'center',

    variants: {
      size: {
        date: { width: DATE_CELL_SIZE, height: DATE_CELL_SIZE },
        year: { width: YEAR_CELL_WIDTH, height: YEAR_CELL_HEIGHT },
      },
      // md.comp.date-picker.modal.date.today.container.outline.color and .width.
      current: {
        true: { borderWidth: TODAY_OUTLINE_WIDTH, borderColor: theme.scheme.primary },
        false: {},
      },
      // md.comp.date-picker.modal.date.selected.container.color.
      selected: {
        true: { backgroundColor: theme.scheme.primary },
        false: {},
      },
      disabled: {
        true: {},
        false: {},
      },
    },
  },

  label: {
    textAlign: 'center',

    variants: {
      // md.comp.date-picker.modal.date.unselected.label-text.color, and the year's unselected color.
      size: {
        date: { color: theme.scheme.onSurface },
        year: { color: theme.scheme.onSurfaceVariant },
      },
      // md.comp.date-picker.modal.date.today.label-text.color.
      current: {
        true: { color: theme.scheme.primary },
        false: {},
      },
      // md.comp.date-picker.modal.date.selected.label-text.color.
      selected: {
        true: { color: theme.scheme.onPrimary },
        false: {},
      },
      disabled: {
        true: { opacity: theme.state.disabledContent },
        false: {},
      },
    },
  },
}));

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

DatePicker.displayName = 'DatePicker';
DatePickerTrigger.displayName = 'DatePickerTrigger';
DatePickerClose.displayName = 'DatePickerClose';
DatePickerConfirm.displayName = 'DatePickerConfirm';
DatePickerView.displayName = 'DatePickerView';
DatePickerSession.displayName = 'DatePickerSession';
DatePickerHeader.displayName = 'DatePickerHeader';
DatePickerSupportingText.displayName = 'DatePickerSupportingText';
DatePickerHeadline.displayName = 'DatePickerHeadline';
DatePickerDivider.displayName = 'DatePickerDivider';
DatePickerBody.displayName = 'DatePickerBody';
DatePickerNav.displayName = 'DatePickerNav';
MenuButton.displayName = 'MenuButton';
DatePickerWeekdays.displayName = 'DatePickerWeekdays';
DatePickerGrid.displayName = 'DatePickerGrid';
DateGrid.displayName = 'DateGrid';
YearGrid.displayName = 'YearGrid';
SelectableCell.displayName = 'SelectableCell';
DatePickerActions.displayName = 'DatePickerActions';

export type {
  DatePickerActionsProps,
  DatePickerBodyProps,
  DatePickerCloseProps,
  DatePickerConfirmProps,
  DatePickerDividerProps,
  DatePickerGridProps,
  DatePickerHeaderProps,
  DatePickerHeadlineProps,
  DatePickerNavProps,
  DatePickerPanel,
  DatePickerProps,
  DatePickerSupportingTextProps,
  DatePickerTriggerProps,
  DatePickerViewProps,
  DatePickerWeekdaysProps,
};
export {
  DatePicker,
  DatePickerActions,
  DatePickerBody,
  DatePickerClose,
  DatePickerConfirm,
  DatePickerDivider,
  DatePickerGrid,
  DatePickerHeader,
  DatePickerHeadline,
  DatePickerNav,
  DatePickerSupportingText,
  DatePickerTrigger,
  DatePickerView,
  DatePickerWeekdays,
  useDatePicker,
  useDatePickerView,
};
