/// Material Design Time Pickers
/// Overview: https://m3.material.io/components/time-pickers/overview
/// Specs: https://m3.material.io/components/time-pickers/specs
/// Guidelines: https://m3.material.io/components/time-pickers/guidelines
/// Accessibility: https://m3.material.io/components/time-pickers/accessibility

import React from 'react';
import type { StyleProp, ViewProps, ViewStyle } from 'react-native';
import { Platform, TextInput as NativeTextInput, useWindowDimensions, View } from 'react-native';
import type { PanGestureConfig, TapGestureConfig } from 'react-native-gesture-handler';
import { GestureDetector, useCompetingGestures, usePanGesture, useTapGesture } from 'react-native-gesture-handler';
import Animated, {
  interpolateColor,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { StyleSheet, withUnistyles } from 'react-native-unistyles';
import { useAnimatedTheme } from 'react-native-unistyles/reanimated';
import { scheduleOnRN, scheduleOnUI } from 'react-native-worklets';

import { Overlay, OverlayCard } from '@/components/custom/overlay';
import { Pressable, type PressableProps } from '@/components/custom/pressable';
import { StateLayer } from '@/components/custom/state-layer';
import { Surface } from '@/components/custom/surface';
import { PressTrigger, type PressTriggerProps } from '@/components/custom/trigger';
import { IconButton, IconButtonIcon, type IconButtonProps } from '@/components/ui/icon-button';
import { Text, type TextProps } from '@/components/ui/text';
import { useControllableState } from '@/hooks/use-controllable-state';
import { useMotionConfig } from '@/hooks/use-motion-config';
import { createComponentContext } from '@/utilities/create-component-context';
import { type ComponentDefaults, Defaults } from '@/utilities/defaults';

// Themed TextInput: the cursor and selection colors follow theme changes without a re-render.
const UniTextInput = withUnistyles(NativeTextInput);

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** A time of day: `hours` from 0 to 23, `minutes` from 0 to 59. */
type TimeValue = {
  hours: number;
  minutes: number;
};

/** How the time is chosen: on the clock dial, or typed into the two fields. */
type TimePickerMode = 'dial' | 'input';

/** Vertical stacks the dial under the fields. Horizontal puts them side by side. */
type TimePickerOrientation = 'vertical' | 'horizontal';

/** One of the two time fields. */
type TimePickerField = 'hour' | 'minute';

/** Half of the day on a 12-hour clock. */
type TimePickerPeriodValue = 'am' | 'pm';

type TimePickerProps = {
  /**
   * Controlled open state. When provided, the consumer owns it and updates it through `onOpenChange`.
   * Omit it to leave the picker uncontrolled, opened by a `TimePickerTrigger`.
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
   * Controlled time. When provided, the consumer owns it and updates it through `onValueChange`, which runs
   * when the person confirms. Omit it to leave the picker uncontrolled.
   */
  value?: TimeValue;

  /** Initial time of an uncontrolled picker. The picker opens on the current time when there is none. */
  defaultValue?: TimeValue;

  /** Called with the chosen time when the person confirms, and only when it changed. Cancel and the scrim never call it. */
  onValueChange?: (time: TimeValue) => void;

  /**
   * Shows a 24-hour clock: no AM and PM buttons, and an inner ring of hours on the dial.
   * @default false
   */
  is24Hour?: boolean;

  /** A `TimePickerTrigger` (anywhere under the picker) and a `TimePickerView`. */
  children?: React.ReactNode;
};

/** With `asChild` the child is the button, and the press and `aria-expanded` are merged into it. */
type TimePickerTriggerProps = Omit<PressTriggerProps, 'action'>;

/** With `asChild` the child is the cancel button, and the press is merged into it. */
type TimePickerCloseProps = Omit<PressTriggerProps, 'action'>;

/** With `asChild` the child is the OK button, and the press is merged into it. */
type TimePickerConfirmProps = Omit<PressTriggerProps, 'action'>;

type TimePickerViewProps = {
  /**
   * The mode the picker opens in. `TimePickerModeToggle` switches it.
   * @default 'dial'
   */
  defaultMode?: TimePickerMode;

  /**
   * Layout of the dial picker. `'auto'` is horizontal when the window is wider than tall and wide enough
   * for it, and vertical otherwise. The input mode is always vertical.
   * @default 'auto'
   */
  orientation?: TimePickerOrientation | 'auto';

  /**
   * Names the picker for a screen reader.
   * @default 'Time picker'
   */
  accessibilityLabel?: string;

  /** Style applied to the container for background, padding and layout. Its corners are the spec's. */
  style?: StyleProp<ViewStyle>;

  /**
   * Accessibility label of the scrim, which is a button that closes the picker.
   * @default 'Close time picker'
   */
  scrimLabel?: string;

  /** The picker's parts, rendered in the order written. */
  children?: React.ReactNode;
};

type TimePickerBodyProps = ViewProps;

type TimePickerSelectorsProps = ViewProps;

type TimePickerFieldsProps = ViewProps;

type TimePickerHourProps = {
  /**
   * Names the field for a screen reader.
   * @default 'Hour'
   */
  accessibilityLabel?: string;

  /** Style applied to the field's surface. Its corners are the spec's. */
  style?: StyleProp<ViewStyle>;
};

type TimePickerMinuteProps = {
  /**
   * Names the field for a screen reader.
   * @default 'Minute'
   */
  accessibilityLabel?: string;

  /** Style applied to the field's surface. Its corners are the spec's. */
  style?: StyleProp<ViewStyle>;
};

type TimePickerSeparatorProps = Omit<TextProps, 'variant' | 'size'>;

type TimePickerPeriodProps = ViewProps & {
  /**
   * Names the group for a screen reader.
   * @default 'AM or PM'
   */
  accessibilityLabel?: string;
};

type TimePickerPeriodItemProps = Omit<PressableProps, 'disabled' | 'style' | 'children'> & {
  /** The half of the day this button chooses. */
  value: TimePickerPeriodValue;

  /** Style applied to the button's surface. Its corners follow the selection. */
  style?: StyleProp<ViewStyle>;

  /** The button's text, such as "AM". */
  children: React.ReactNode;
};

type TimePickerDialProps = Omit<ViewProps, 'children'> & {
  /**
   * The word a screen reader says before an hour on the dial ("Hour 7 of 12").
   * @default 'Hour'
   */
  hourLabel?: string;

  /**
   * The word a screen reader says before a minute on the dial ("Minute 25 of 60").
   * @default 'Minute'
   */
  minuteLabel?: string;
};

type TimePickerErrorProps = Omit<TextProps, 'variant' | 'size'>;

type TimePickerActionsProps = ViewProps;

type TimePickerModeToggleProps = Omit<IconButtonProps, 'children'> & {
  /**
   * Accessibility label of the button while the dial shows.
   * @default 'Switch to text input'
   */
  inputLabel?: string;

  /**
   * Accessibility label of the button while the fields take text.
   * @default 'Switch to clock dial'
   */
  dialLabel?: string;
};

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

/** What `TimePicker` shares with its trigger, its close and confirm parts, and its view. */
type TimePickerContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  /** The confirmed time, or `undefined` until one is. */
  value: TimeValue | undefined;
  setValue: (time: TimeValue) => void;
  is24Hour: boolean;
};

const [TimePickerProvider, useTimePicker] = createComponentContext<TimePickerContextValue>('TimePicker');

/** What the open view shares with its parts. It mounts on every open, so it starts from the confirmed time each time. */
type TimePickerViewContextValue = {
  /** The time chosen so far, which OK confirms. */
  draft: TimeValue;
  mode: TimePickerMode;
  /** The layout in use. Always `'vertical'` in the input mode. */
  orientation: TimePickerOrientation;
  /** The field the dial sets, or the one last focused. */
  activeField: TimePickerField;
  setActiveField: (field: TimePickerField) => void;
  /** Sets a field to the number the clock shows: an hour from 1 to 12 (0 to 23 on a 24-hour clock), or a minute. */
  pickValue: (field: TimePickerField, shown: number) => void;
  /** What has been typed into a field and not yet formatted. */
  typed: Partial<Record<TimePickerField, string>>;
  typeText: (field: TimePickerField, text: string) => void;
  /** Formats a field again when it loses focus, unless what it holds is invalid. */
  endTyping: (field: TimePickerField) => void;
  /** Which typed values are not a time. */
  invalid: Record<TimePickerField, boolean>;
  selectPeriod: (period: TimePickerPeriodValue) => void;
  toggleMode: () => void;
};

const [TimePickerViewProvider, useTimePickerView] =
  createComponentContext<TimePickerViewContextValue>('TimePickerView');

// ---------------------------------------------------------------------------
// Constants (md.comp.time-pickers.*)
// ---------------------------------------------------------------------------

/** md.comp.time-pickers.scroll-field.container.width and .height. */
const FIELD_WIDTH = 100;
const FIELD_HEIGHT = 120;
/** md.comp.time-pickers.dial.vertical.scroll-field.container.width: the 24-hour vertical dial's wider fields. */
const FIELD_WIDTH_24H = 132;
/** md.comp.scroll-field.active.container.outline.width. */
const FIELD_OUTLINE_WIDTH = 2;
/** md.comp.time-pickers.separator.width. */
const SEPARATOR_WIDTH = 16;

/** md.comp.time-pickers.period-selector.gap. */
const PERIOD_GAP = 8;
/** md.comp.time-pickers.modal.period-selector.width. */
const PERIOD_WIDTH = 56;
/** The two stacked buttons and their gap are as tall as a field. */
const PERIOD_HEIGHT = (FIELD_HEIGHT - PERIOD_GAP) / 2;
/**
 * md.comp.time-pickers.dial.horizontal.period-selector.width and .gap. The row they make is as wide as the
 * two fields and their separator, so the horizontal selectors share one width.
 */
const PERIOD_WIDTH_HORIZONTAL = 100;
const PERIOD_GAP_HORIZONTAL = 16;

/** md.comp.time-pickers.dial.face.container.size. */
const DIAL_SIZE = 256;
/** md.comp.time-pickers.dial.selector.handle.container.size, .center.container.size and .track.width. */
const HANDLE_SIZE = 48;
const CENTER_SIZE = 8;
const TRACK_WIDTH = 2;
const DIAL_CENTER = DIAL_SIZE / 2;
/** The outer ring keeps the handle inside the face. */
const OUTER_RADIUS = DIAL_CENTER - HANDLE_SIZE / 2;
/** The 24-hour clock's inner ring. It has no token: this is the proportion of the baseline dial. */
const INNER_RADIUS = 68;
/** A label is drawn as selected when the handle's center is this close, and unselected past the second distance. */
const LABEL_COVERED_DISTANCE = 16;
const LABEL_CLEAR_DISTANCE = 24;

/** md.comp.time-pickers.padding.* and .dial.horizontal.padding.*. */
const PADDING = 12;
const PADDING_HORIZONTAL_LAYOUT = 24;
/** md.comp.time-pickers.dial.gap.vertical, .dial.horizontal.gap.vertical and .dial.horizontal.gap.horizontal. */
const GAP = 12;
const GAP_HORIZONTAL_LAYOUT = 24;
const DIAL_COLUMN_GAP = 52;
/** md.comp.time-pickers.gap.fields-periods and .dial.horizontal.gap.fields-periods. */
const FIELDS_PERIOD_GAP = 8;
const FIELDS_PERIOD_GAP_HORIZONTAL = 16;
/** md.comp.time-pickers.gap.actions. */
const ACTIONS_GAP = 8;

/** The picker keeps this far from the window edge. */
const CONTAINER_INSET = 24;

// The content widths, from the widths above: two fields with their separator, and what sits beside them.
const FIELDS_WIDTH = 2 * FIELD_WIDTH + SEPARATOR_WIDTH;
const VERTICAL_WIDTH = 2 * PADDING + FIELDS_WIDTH + FIELDS_PERIOD_GAP + PERIOD_WIDTH;
const COMPACT_WIDTH = 2 * PADDING + FIELDS_WIDTH;
const HORIZONTAL_WIDTH = 2 * PADDING_HORIZONTAL_LAYOUT + FIELDS_WIDTH + DIAL_COLUMN_GAP + DIAL_SIZE;
/** The narrowest window `orientation="auto"` lays out horizontally. */
const HORIZONTAL_MIN_WINDOW_WIDTH = HORIZONTAL_WIDTH + 2 * CONTAINER_INSET;

/** The 12 positions of a ring, clockwise from the top. */
const DIAL_STEPS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

const ACTIVATE_ACTIONS = [{ name: 'activate' }];

// The action row holds text buttons and the standard icon button that switches the mode. Set on the row, not
// on the root, so a consumer's buttons elsewhere keep their own look. A prop on a button still wins.
const ACTIONS_DEFAULTS: Partial<ComponentDefaults> = {
  button: { variant: 'text' },
  iconButton: { variant: 'standard' },
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function padTwo(n: number): string {
  return n.toString().padStart(2, '0');
}

function isValidTime({ hours, minutes }: TimeValue): boolean {
  return (
    Number.isInteger(hours) && Number.isInteger(minutes) && hours >= 0 && hours < 24 && minutes >= 0 && minutes < 60
  );
}

function getCurrentTime(): TimeValue {
  const now = new Date();
  return { hours: now.getHours(), minutes: now.getMinutes() };
}

/** The number a clock shows for a field: 1 to 12 or 0 to 23 for the hour, 0 to 59 for the minute. */
function getShownValue(field: TimePickerField, time: TimeValue, is24Hour: boolean): number {
  if (field === 'minute') return time.minutes;
  if (is24Hour) return time.hours;
  return time.hours % 12 || 12;
}

/** A field's text, always two digits. */
function formatField(field: TimePickerField, time: TimeValue, is24Hour: boolean): string {
  return padTwo(getShownValue(field, time, is24Hour));
}

/** The number typed into a field, or `null` when it is not one the field can hold. */
function parseField(field: TimePickerField, text: string, is24Hour: boolean): number | null {
  if (!/^\d{1,2}$/.test(text)) return null;
  const n = Number(text);
  if (field === 'minute') return n <= 59 ? n : null;
  if (is24Hour) return n <= 23 ? n : null;
  return n >= 1 && n <= 12 ? n : null;
}

/** The angle of a shown value, in degrees clockwise from 12 o'clock. */
function getDialAngle(field: TimePickerField, shown: number): number {
  return field === 'minute' ? shown * 6 : (shown % 12) * 30;
}

/** Hours 12 to 23 sit on the inner ring of a 24-hour clock. Everything else is on the outer one. */
function getDialRadius(field: TimePickerField, shown: number, is24Hour: boolean): number {
  return field === 'hour' && is24Hour && shown >= 12 ? INNER_RADIUS : OUTER_RADIUS;
}

/** The angle equal to `to` that is nearest `from`, so the hand never turns the long way round. */
function getNearestAngle(from: number, to: number): number {
  'worklet';
  return from + ((((to - from) % 360) + 540) % 360) - 180;
}

/** The value under a touch on the dial, with the angle and ring the hand takes for it. */
function readDial(x: number, y: number, field: TimePickerField, is24Hour: boolean) {
  'worklet';
  const dx = x - DIAL_CENTER;
  const dy = y - DIAL_CENTER;
  const angle = ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360;

  if (field === 'minute') {
    const minute = Math.round(angle / 6) % 60;
    return { value: minute, angle: minute * 6, radius: OUTER_RADIUS };
  }

  const step = Math.round(angle / 30) % 12;
  if (!is24Hour) return { value: step === 0 ? 12 : step, angle: step * 30, radius: OUTER_RADIUS };

  const inner = Math.sqrt(dx * dx + dy * dy) < (OUTER_RADIUS + INNER_RADIUS) / 2;
  return { value: inner ? step + 12 : step, angle: step * 30, radius: inner ? INNER_RADIUS : OUTER_RADIUS };
}

/** Cursor and selection colors of the text inputs. */
const mapInputColors = (theme: { scheme: { primary: string; primaryContainer: string } }) => ({
  cursorColor: theme.scheme.primary,
  selectionColor: theme.scheme.primaryContainer,
});

// ---------------------------------------------------------------------------
// TimePicker
// ---------------------------------------------------------------------------

/**
 * **M3 Time picker** (modal, dial and input). Owns the open state and the confirmed time, and shares them with
 * its parts. It renders no UI itself.
 *
 * Put a `TimePickerTrigger` (optional) and a `TimePickerView` inside it, side by side. The trigger stays in
 * the page, and the view is the overlay that opens. Without a trigger, control it with `open` and
 * `onOpenChange`. The view starts from the confirmed time on every open, and `onValueChange` runs when the
 * person confirms.
 *
 * @example
 * ```tsx
 * <TimePicker value={time} onValueChange={setTime}>
 *   <TimePickerTrigger asChild>
 *     <Button><ButtonLabel>Pick a time</ButtonLabel></Button>
 *   </TimePickerTrigger>
 *   <TimePickerView>
 *     <TimePickerBody>
 *       <TimePickerSelectors>
 *         <TimePickerFields>
 *           <TimePickerHour />
 *           <TimePickerSeparator />
 *           <TimePickerMinute />
 *         </TimePickerFields>
 *         <TimePickerPeriod>
 *           <TimePickerPeriodItem value="am">AM</TimePickerPeriodItem>
 *           <TimePickerPeriodItem value="pm">PM</TimePickerPeriodItem>
 *         </TimePickerPeriod>
 *       </TimePickerSelectors>
 *       <TimePickerDial />
 *     </TimePickerBody>
 *     <TimePickerError>Enter a valid time</TimePickerError>
 *     <TimePickerActions>
 *       <TimePickerModeToggle />
 *       <TimePickerClose asChild><Button><ButtonLabel>Cancel</ButtonLabel></Button></TimePickerClose>
 *       <TimePickerConfirm asChild><Button><ButtonLabel>OK</ButtonLabel></Button></TimePickerConfirm>
 *     </TimePickerActions>
 *   </TimePickerView>
 * </TimePicker>
 * ```
 */
function TimePicker({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  value: valueProp,
  defaultValue,
  onValueChange,
  is24Hour = false,
  children,
}: TimePickerProps) {
  if (__DEV__ && valueProp && !isValidTime(valueProp)) {
    console.warn('TimePicker: "value" needs whole "hours" from 0 to 23 and "minutes" from 0 to 59.');
  }
  if (__DEV__ && defaultValue && !isValidTime(defaultValue)) {
    console.warn('TimePicker: "defaultValue" needs whole "hours" from 0 to 23 and "minutes" from 0 to 59.');
  }

  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const [value, setValue] = useControllableState<TimeValue | undefined>({
    value: valueProp,
    defaultValue,
    onChange: (next) => {
      if (next) onValueChange?.(next);
    },
  });

  const ctx = React.useMemo<TimePickerContextValue>(
    () => ({ open, setOpen, value, setValue, is24Hour }),
    [open, setOpen, value, setValue, is24Hour],
  );

  return <TimePickerProvider value={ctx}>{children}</TimePickerProvider>;
}

// ---------------------------------------------------------------------------
// TimePickerTrigger
// ---------------------------------------------------------------------------

/**
 * Opens the picker. With `asChild`, wrap the button that should do it; the child keeps its own
 * `accessibilityLabel`, and an `onPress` on it runs before the picker opens.
 */
function TimePickerTrigger({ children, ...props }: TimePickerTriggerProps) {
  const { open, setOpen } = useTimePicker();

  return (
    <PressTrigger aria-expanded={open} action={() => setOpen(true)} {...props}>
      {children}
    </PressTrigger>
  );
}

// ---------------------------------------------------------------------------
// TimePickerClose
// ---------------------------------------------------------------------------

/** Closes the picker without confirming, so the time the person chose is dropped. Wrap the cancel button. */
function TimePickerClose({ children, ...props }: TimePickerCloseProps) {
  const { setOpen } = useTimePicker();

  return (
    <PressTrigger action={() => setOpen(false)} {...props}>
      {children}
    </PressTrigger>
  );
}

// ---------------------------------------------------------------------------
// TimePickerConfirm
// ---------------------------------------------------------------------------

/**
 * Confirms the time the person chose, calls `onValueChange` with it when it changed, and closes the picker.
 * While a typed value is invalid it does neither, and the picker stays open. Wrap the OK button.
 */
function TimePickerConfirm({ children, ...props }: TimePickerConfirmProps) {
  const { setOpen, value, setValue } = useTimePicker();
  const { draft, invalid } = useTimePickerView();

  const confirm = () => {
    if (invalid.hour || invalid.minute) return;
    // A time is compared by identity, so compare its numbers: choosing the confirmed time again changes nothing.
    if (!value || value.hours !== draft.hours || value.minutes !== draft.minutes) setValue(draft);
    setOpen(false);
  };

  return (
    <PressTrigger action={confirm} {...props}>
      {children}
    </PressTrigger>
  );
}

// ---------------------------------------------------------------------------
// TimePickerView
// ---------------------------------------------------------------------------

/**
 * The overlay that opens: the scrim and the container. It renders nothing while the picker is closed, and
 * stays until the close animation ends. A scrim press and the hardware back button close it without
 * confirming.
 *
 * The parts render where they are written, so write them in the order they should appear.
 */
function TimePickerView({
  defaultMode = 'dial',
  orientation = 'auto',
  accessibilityLabel = 'Time picker',
  style,
  scrimLabel = 'Close time picker',
  children,
}: TimePickerViewProps) {
  const { open, setOpen } = useTimePicker();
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
        <TimePickerSession defaultMode={defaultMode} orientation={orientation}>
          {children}
        </TimePickerSession>
      </OverlayCard>
    </Overlay>
  );
}

// ---------------------------------------------------------------------------
// TimePickerSession (internal): the time chosen so far, which mounts with the open view
// ---------------------------------------------------------------------------

type TimePickerSessionProps = {
  defaultMode: TimePickerMode;
  orientation: TimePickerOrientation | 'auto';
  children?: React.ReactNode;
};

function TimePickerSession({ defaultMode, orientation: orientationProp, children }: TimePickerSessionProps) {
  const { value, is24Hour } = useTimePicker();
  const window = useWindowDimensions();

  // Read once per open: the overlay mounts this on every open, so it always starts from the confirmed time.
  const [draft, setDraft] = React.useState(() => value ?? getCurrentTime());
  const [mode, setMode] = React.useState(defaultMode);
  const [activeField, setActiveField] = React.useState<TimePickerField>('hour');
  const [typed, setTyped] = React.useState<Partial<Record<TimePickerField, string>>>({});

  const fits = window.width > window.height && window.width >= HORIZONTAL_MIN_WINDOW_WIDTH;
  const preferred = orientationProp === 'auto' ? (fits ? 'horizontal' : 'vertical') : orientationProp;
  const orientation: TimePickerOrientation = mode === 'input' ? 'vertical' : preferred;

  const pickValue = React.useCallback((field: TimePickerField, shown: number) => {
    setDraft((prev) => {
      if (field === 'minute') return { ...prev, minutes: shown };
      // A 12-hour clock keeps the half of the day: 12 is the first hour of it.
      const hours = is24Hour ? shown : (shown % 12) + (prev.hours >= 12 ? 12 : 0);
      return { ...prev, hours };
    });
  }, [is24Hour]);

  // The draft follows every keystroke that makes a time, so OK never confirms an older value than the one shown.
  const typeText = React.useCallback((field: TimePickerField, text: string) => {
    setTyped((prev) => ({ ...prev, [field]: text }));
    const shown = parseField(field, text, is24Hour);
    if (shown !== null) pickValue(field, shown);
  }, [is24Hour, pickValue]);

  const endTyping = React.useCallback((field: TimePickerField) => {
    setTyped((prev) => {
      const text = prev[field];
      if (text === undefined || parseField(field, text, is24Hour) === null) return prev;
      return { ...prev, [field]: undefined };
    });
  }, [is24Hour]);

  const selectPeriod = React.useCallback((period: TimePickerPeriodValue) => {
    setDraft((prev) => ({ ...prev, hours: (prev.hours % 12) + (period === 'pm' ? 12 : 0) }));
  }, []);

  // The dial shows the draft, so text that is not a time is dropped with the fields that held it.
  const toggleMode = React.useCallback(() => {
    setTyped({});
    setMode((prev) => (prev === 'dial' ? 'input' : 'dial'));
  }, []);

  const invalidHour = typed.hour !== undefined && parseField('hour', typed.hour, is24Hour) === null;
  const invalidMinute = typed.minute !== undefined && parseField('minute', typed.minute, is24Hour) === null;

  const ctx = React.useMemo<TimePickerViewContextValue>(
    () => ({
      draft,
      mode,
      orientation,
      activeField,
      setActiveField,
      pickValue,
      typed,
      typeText,
      endTyping,
      invalid: { hour: invalidHour, minute: invalidMinute },
      selectPeriod,
      toggleMode,
    }),
    [
      draft,
      mode,
      orientation,
      activeField,
      pickValue,
      typed,
      typeText,
      endTyping,
      invalidHour,
      invalidMinute,
      selectPeriod,
      toggleMode,
    ],
  );

  // A 24-hour input has no period buttons, so it is narrower.
  pickerStyles.useVariants({
    layout: orientation === 'horizontal' ? 'horizontal' : is24Hour && mode === 'input' ? 'compact' : 'vertical',
  });

  return (
    <TimePickerViewProvider value={ctx}>
      <View style={pickerStyles.content}>{children}</View>
    </TimePickerViewProvider>
  );
}

// ---------------------------------------------------------------------------
// TimePickerBody, TimePickerSelectors and TimePickerFields: layout
// ---------------------------------------------------------------------------

/** Holds the selectors and the dial: stacked when vertical, side by side when horizontal. */
function TimePickerBody({ style, ...props }: TimePickerBodyProps) {
  const { orientation } = useTimePickerView();
  pickerStyles.useVariants({ orientation });
  return <View style={[pickerStyles.body, style]} {...props} />;
}

/** Holds the fields and the period buttons: side by side when vertical, stacked when horizontal. */
function TimePickerSelectors({ style, ...props }: TimePickerSelectorsProps) {
  const { orientation } = useTimePickerView();
  pickerStyles.useVariants({ orientation });
  return <View style={[pickerStyles.selectors, style]} {...props} />;
}

/** The row of the hour field, the separator and the minute field. */
function TimePickerFields({ style, ...props }: TimePickerFieldsProps) {
  return <View style={[pickerStyles.fields, style]} {...props} />;
}

// ---------------------------------------------------------------------------
// TimePickerHour and TimePickerMinute
// ---------------------------------------------------------------------------

/** The hour field. On the dial it chooses what the dial sets. In the input mode it takes text. */
function TimePickerHour({ accessibilityLabel = 'Hour', style }: TimePickerHourProps) {
  return <TimeField field="hour" accessibilityLabel={accessibilityLabel} style={style} />;
}

/** The minute field. On the dial it chooses what the dial sets. In the input mode it takes text. */
function TimePickerMinute({ accessibilityLabel = 'Minute', style }: TimePickerMinuteProps) {
  return <TimeField field="minute" accessibilityLabel={accessibilityLabel} style={style} />;
}

type TimeFieldProps = {
  field: TimePickerField;
  accessibilityLabel: string;
  style: StyleProp<ViewStyle>;
};

/**
 * One time field, drawn as the spec's scroll field container. A toggle on the dial: a `Pressable` around a
 * `Surface`. In the input mode a static `Surface` around a text input, which draws no press feedback.
 */
function TimeField({ field, accessibilityLabel, style }: TimeFieldProps) {
  const { is24Hour } = useTimePicker();
  const { draft, mode, orientation, activeField, setActiveField, typed, typeText, endTyping, invalid } =
    useTimePickerView();

  const active = activeField === field;
  const text = formatField(field, draft, is24Hour);
  fieldStyles.useVariants({
    active,
    error: invalid[field],
    wide: is24Hour && mode === 'dial' && orientation === 'vertical',
  });

  if (mode === 'input') {
    return (
      <Surface shape="large" focus={false} style={[fieldStyles.container, style]}>
        <UniTextInput
          style={fieldStyles.input}
          uniProps={mapInputColors}
          value={typed[field] ?? text}
          onChangeText={(next) => typeText(field, next)}
          onFocus={() => setActiveField(field)}
          onBlur={() => endTyping(field)}
          keyboardType="number-pad"
          maxLength={2}
          selectTextOnFocus
          accessibilityLabel={accessibilityLabel}
        />
      </Surface>
    );
  }

  return (
    <Pressable
      speed="fast"
      onPress={() => setActiveField(field)}
      accessibilityRole="button"
      // The label replaces the text for a screen reader, so it carries the value too.
      accessibilityLabel={`${accessibilityLabel} ${text}`}
      accessibilityState={{ selected: active }}
      // Web: a toggle reports `aria-pressed`; RN Web maps `selected` to the wrong attribute.
      {...(Platform.OS === 'web' && { 'aria-pressed': active })}
    >
      <Surface shape="large" style={[fieldStyles.container, style]}>
        <StateLayer color="onSurface" />
        <Text variant="display" size="large" style={fieldStyles.value}>
          {text}
        </Text>
      </Surface>
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// TimePickerSeparator
// ---------------------------------------------------------------------------

/** The colon between the two fields. Children replace it. */
function TimePickerSeparator({ style, children, ...props }: TimePickerSeparatorProps) {
  return (
    <Text
      variant="display"
      size="large"
      style={[pickerStyles.separator, style]}
      importantForAccessibility="no"
      accessibilityElementsHidden
      {...props}
    >
      {children ?? ':'}
    </Text>
  );
}

// ---------------------------------------------------------------------------
// TimePickerPeriod and TimePickerPeriodItem
// ---------------------------------------------------------------------------

/** The AM and PM radio group. It renders nothing on a 24-hour clock. */
function TimePickerPeriod({ style, accessibilityLabel = 'AM or PM', ...props }: TimePickerPeriodProps) {
  const { is24Hour } = useTimePicker();
  const { orientation } = useTimePickerView();
  pickerStyles.useVariants({ orientation });
  if (is24Hour) return null;

  return (
    <View style={[pickerStyles.period, style]} role="radiogroup" accessibilityLabel={accessibilityLabel} {...props} />
  );
}

/**
 * One half of the day: a toggle button that is a pill, and squares its corners when selected. It is not a
 * `Button`, whose label and state layer colors cannot match this spec.
 */
function TimePickerPeriodItem({ value, style, children, onPress, ...props }: TimePickerPeriodItemProps) {
  const { draft, orientation, selectPeriod } = useTimePickerView();
  const selected = (draft.hours >= 12 ? 'pm' : 'am') === value;
  periodStyles.useVariants({ orientation, selected });

  return (
    <Pressable
      speed="fast"
      onPress={(e) => {
        onPress?.(e);
        selectPeriod(value);
      }}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      {...(Platform.OS === 'web' && { 'aria-checked': selected })}
      {...props}
    >
      {/* md.comp.time-pickers.modal.period-selector.selected.shape and .unselected.shape */}
      <Surface shape={selected ? 'large' : 'full'} style={[periodStyles.container, style]}>
        <StateLayer color={selected ? 'onPrimaryContainer' : 'onSurface'} />
        <Text variant="title" size="medium" style={[periodStyles.label, selected && periodStyles.labelSelected]}>
          {children}
        </Text>
      </Surface>
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// TimePickerDial
// ---------------------------------------------------------------------------

/**
 * The clock dial, which sets the active field. Choosing an hour moves on to the minutes. It renders nothing
 * in the input mode.
 */
function TimePickerDial(props: TimePickerDialProps) {
  const { mode } = useTimePickerView();
  return mode === 'dial' ? <ClockDial {...props} /> : null;
}

/**
 * The face, the hand and the labels. The hand is one angle and one radius on the UI thread: it springs to a
 * tapped value or a newly chosen field, and follows a drag directly. Only transforms and label colors animate.
 */
function ClockDial({ hourLabel = 'Hour', minuteLabel = 'Minute', style, ...props }: TimePickerDialProps) {
  const { is24Hour } = useTimePicker();
  const { draft, activeField, setActiveField, pickValue } = useTimePickerView();
  const motion = useMotionConfig('fast');

  const shown = getShownValue(activeField, draft, is24Hour);
  const targetAngle = getDialAngle(activeField, shown);
  const targetRadius = getDialRadius(activeField, shown, is24Hour);

  const angle = useSharedValue(targetAngle);
  const radius = useSharedValue(targetRadius);
  const dragging = useSharedValue(false);
  const reported = useSharedValue(-1);

  // The check and the springs run in one worklet, so a drag cannot start between them, and JS never blocks
  // on a read of the UI thread's values.
  React.useEffect(() => {
    scheduleOnUI(
      (toAngle: number, toRadius: number) => {
        'worklet';
        // A drag places the hand itself, and a spring toward an older value would fight it.
        if (dragging.value) return;
        angle.value = withSpring(getNearestAngle(angle.value, toAngle), motion.spatial.value);
        radius.value = withSpring(toRadius, motion.spatial.value);
      },
      targetAngle,
      targetRadius,
    );
  }, [targetAngle, targetRadius, angle, radius, dragging, motion.spatial]);

  const report = React.useCallback((value: number) => pickValue(activeField, value), [activeField, pickValue]);
  const commit = React.useCallback((value: number) => {
    pickValue(activeField, value);
    if (activeField === 'hour') setActiveField('minute');
  }, [activeField, pickValue, setActiveField]);

  const tapConfig = React.useMemo<TapGestureConfig>(
    () => ({
      onDeactivate: (e) => {
        'worklet';
        if (!e.canceled) scheduleOnRN(commit, readDial(e.x, e.y, activeField, is24Hour).value);
      },
    }),
    [activeField, is24Hour, commit],
  );

  const panConfig = React.useMemo<PanGestureConfig>(
    () => ({
      minDistance: 0,
      onActivate: () => {
        'worklet';
        dragging.value = true;
        reported.value = -1;
      },
      onUpdate: (e) => {
        'worklet';
        const next = readDial(e.x, e.y, activeField, is24Hour);
        angle.value = getNearestAngle(angle.value, next.angle);
        radius.value = next.radius;
        // JS hears about a value once, not on every frame.
        if (next.value !== reported.value) {
          reported.value = next.value;
          scheduleOnRN(report, next.value);
        }
      },
      onDeactivate: (e) => {
        'worklet';
        dragging.value = false;
        if (e.canceled) return;
        // Placed here too, so the release does not depend on the value having changed.
        const last = readDial(e.x, e.y, activeField, is24Hour);
        angle.value = getNearestAngle(angle.value, last.angle);
        radius.value = last.radius;
        scheduleOnRN(commit, last.value);
      },
      onFinalize: () => {
        'worklet';
        dragging.value = false;
      },
    }),
    [activeField, is24Hour, report, commit, angle, radius, dragging, reported],
  );

  const tap = useTapGesture(tapConfig);
  const pan = usePanGesture(panConfig);
  const gesture = useCompetingGestures(tap, pan);

  const handStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${angle.value}deg` }] }));
  // The track is as long as the outer ring and scales down to the inner one, from the center.
  const trackStyle = useAnimatedStyle(() => ({ transform: [{ scaleY: radius.value / OUTER_RADIUS }] }));
  const handleStyle = useAnimatedStyle(() => ({ transform: [{ translateY: OUTER_RADIUS - radius.value }] }));

  const numbers = React.useMemo(() => {
    if (activeField === 'minute') {
      return DIAL_STEPS.map((step) => ({ value: step * 5, text: padTwo(step * 5) }));
    }
    if (!is24Hour) {
      return DIAL_STEPS.map((step) => ({ value: step || 12, text: String(step || 12) }));
    }
    return [...DIAL_STEPS, ...DIAL_STEPS.map((step) => step + 12)].map((hour) => ({ value: hour, text: padTwo(hour) }));
  }, [activeField, is24Hour]);

  const getLabel = (value: number) => {
    if (activeField === 'minute') return `${minuteLabel} ${value} of 60`;
    return is24Hour ? `${hourLabel} ${value}` : `${hourLabel} ${value} of 12`;
  };

  return (
    // The consumer's style and props go on a wrapper: the touch maths needs the detector's view to be the face.
    <View style={[dialStyles.wrapper, style]} {...props}>
      <GestureDetector gesture={gesture}>
        <View style={dialStyles.root}>
          {/* Static container: it takes no press feedback and no focus ring. */}
          <Surface shape="full" focus={false} style={dialStyles.face}>
            <Animated.View style={[dialStyles.hand, handStyle]} pointerEvents="none">
              <Animated.View style={[dialStyles.track, trackStyle]} />
              <Animated.View style={[dialStyles.handle, handleStyle]} />
            </Animated.View>
            <View style={dialStyles.center} pointerEvents="none" />
            {numbers.map(({ value, text }) => (
              <DialNumber
                key={`${activeField}-${value}`}
                value={value}
                position={getDialAngle(activeField, value)}
                ring={getDialRadius(activeField, value, is24Hour)}
                selected={value === shown}
                accessibilityLabel={getLabel(value)}
                angle={angle}
                radius={radius}
                onSelect={commit}
              >
                {text}
              </DialNumber>
            ))}
          </Surface>
        </View>
      </GestureDetector>
    </View>
  );
}

// ---------------------------------------------------------------------------
// DialNumber (internal): one label on the dial
// ---------------------------------------------------------------------------

type DialNumberProps = {
  value: number;
  /** The number as the dial writes it. */
  children: string;
  /** Where the label sits, in degrees clockwise from 12 o'clock. */
  position: number;
  /** The radius of the ring the label sits on. */
  ring: number;
  selected: boolean;
  accessibilityLabel: string;
  /** The hand's angle and radius, which decide the label's color. */
  angle: SharedValue<number>;
  radius: SharedValue<number>;
  onSelect: (value: number) => void;
};

/**
 * A 48dp target with its number. The color follows the distance from the handle, so a label turns
 * `onPrimary` as the hand reaches it and not when the value changes.
 */
const DialNumber = React.memo(function ({
  value,
  children,
  position,
  ring,
  selected,
  accessibilityLabel,
  angle,
  radius,
  onSelect,
}: DialNumberProps) {
  const theme = useAnimatedTheme();
  const radians = (position * Math.PI) / 180;
  const x = ring * Math.sin(radians);
  const y = -ring * Math.cos(radians);

  const colorStyle = useAnimatedStyle(() => {
    const hand = (angle.value * Math.PI) / 180;
    const dx = radius.value * Math.sin(hand) - x;
    const dy = -radius.value * Math.cos(hand) - y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return {
      color: interpolateColor(
        Math.min(Math.max(distance, LABEL_COVERED_DISTANCE), LABEL_CLEAR_DISTANCE),
        [LABEL_COVERED_DISTANCE, LABEL_CLEAR_DISTANCE],
        // md.comp.time-pickers.dial.hour.selected.label-text.color and .unselected
        [theme.value.scheme.onPrimary, theme.value.scheme.onSurface],
      ),
    };
  });

  const activate = () => onSelect(value);

  return (
    <View
      style={dialStyles.number(x, y)}
      accessible
      role="button"
      aria-selected={selected}
      accessibilityLabel={accessibilityLabel}
      accessibilityActions={ACTIVATE_ACTIONS}
      onAccessibilityAction={activate}
      onAccessibilityTap={activate}
    >
      <Animated.Text style={[dialStyles.numberText, colorStyle]}>{children}</Animated.Text>
    </View>
  );
});

// ---------------------------------------------------------------------------
// TimePickerError
// ---------------------------------------------------------------------------

/** The message under the fields. It renders its children only while a typed value is invalid. */
function TimePickerError({ style, ...props }: TimePickerErrorProps) {
  const { invalid } = useTimePickerView();
  if (!invalid.hour && !invalid.minute) return null;

  return (
    <Text
      variant="body"
      size="small"
      style={[pickerStyles.error, style]}
      role="alert"
      accessibilityLiveRegion="polite"
      {...props}
    />
  );
}

// ---------------------------------------------------------------------------
// TimePickerActions and TimePickerModeToggle
// ---------------------------------------------------------------------------

/**
 * The action row. Buttons in it are text buttons and icon buttons are standard ones, unless a prop says
 * otherwise.
 *
 * Put the `TimePickerModeToggle` first, then the cancel button in a `TimePickerClose` and the OK button in a
 * `TimePickerConfirm`.
 */
function TimePickerActions({ style, children, ...props }: TimePickerActionsProps) {
  return (
    <Defaults value={ACTIONS_DEFAULTS}>
      <View style={[pickerStyles.actions, style]} {...props}>
        {children}
      </View>
    </Defaults>
  );
}

/** Switches between the dial and the text fields. It takes the start of the action row. */
function TimePickerModeToggle({
  inputLabel = 'Switch to text input',
  dialLabel = 'Switch to clock dial',
  style,
  onPress,
  ...props
}: TimePickerModeToggleProps) {
  const { mode, toggleMode } = useTimePickerView();

  return (
    <IconButton
      onPress={(e) => {
        onPress?.(e);
        toggleMode();
      }}
      accessibilityLabel={mode === 'dial' ? inputLabel : dialLabel}
      style={[pickerStyles.modeToggle, style]}
      {...props}
    >
      <IconButtonIcon name={mode === 'dial' ? 'keyboard' : 'schedule'} />
    </IconButton>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const pickerStyles = StyleSheet.create((theme, rt) => ({
  // The card shrinks to the content's width instead of filling the window.
  frame: {
    width: 'auto',
    maxWidth: '100%',
  },

  // md.comp.time-pickers.modal.container.color. The card owns the corners and the elevation.
  container: {
    backgroundColor: theme.scheme.surfaceContainer,
  },

  content: {
    maxWidth: '100%',

    variants: {
      layout: {
        vertical: { width: VERTICAL_WIDTH, padding: PADDING, gap: GAP },
        compact: { width: COMPACT_WIDTH, padding: PADDING, gap: GAP },
        horizontal: { width: HORIZONTAL_WIDTH, padding: PADDING_HORIZONTAL_LAYOUT, gap: GAP_HORIZONTAL_LAYOUT },
      },
    },
  },

  body: {
    alignItems: 'center',

    variants: {
      orientation: {
        vertical: { flexDirection: 'column', gap: GAP },
        horizontal: { flexDirection: 'row', gap: DIAL_COLUMN_GAP },
      },
    },
  },

  selectors: {
    alignItems: 'center',
    justifyContent: 'center',

    variants: {
      orientation: {
        vertical: { flexDirection: 'row', gap: FIELDS_PERIOD_GAP },
        horizontal: { flexDirection: 'column', gap: FIELDS_PERIOD_GAP_HORIZONTAL },
      },
    },
  },

  // A time reads hours then minutes in every writing direction. A right-to-left root mirrors a row, so it is
  // reversed there to stay left to right.
  fields: {
    flexDirection: rt.rtl ? 'row-reverse' : 'row',
    alignItems: 'center',
  },

  // md.comp.time-pickers.separator.color and .label-text.type.
  separator: {
    ...theme.typography.emphasized.display.large,
    width: SEPARATOR_WIDTH,
    textAlign: 'center',
    color: theme.scheme.onSurface,
  },

  period: {
    variants: {
      orientation: {
        vertical: { flexDirection: 'column', gap: PERIOD_GAP },
        horizontal: { flexDirection: 'row', gap: PERIOD_GAP_HORIZONTAL },
      },
    },
  },

  error: {
    color: theme.scheme.error,
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    alignSelf: 'stretch',
    gap: ACTIONS_GAP,
  },

  // Takes the start of the row, away from the buttons at the end.
  modeToggle: {
    marginEnd: 'auto',
  },
}));

// A time field. Variants run in the order they are written, so error wins over active.
const fieldStyles = StyleSheet.create((theme) => ({
  // md.comp.scroll-field.container.color. The outline is always there, so activating a field moves nothing.
  container: {
    height: FIELD_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.scheme.surfaceContainerLowest,
    borderWidth: FIELD_OUTLINE_WIDTH,
    borderColor: 'transparent',

    variants: {
      wide: {
        true: { width: FIELD_WIDTH_24H },
        false: { width: FIELD_WIDTH },
      },
      // md.comp.scroll-field.active.container.outline.color.
      active: {
        true: { borderColor: theme.scheme.primary },
        false: {},
      },
      error: {
        true: { borderColor: theme.scheme.error },
        false: {},
      },
    },
  },

  // md.comp.scroll-field.item.selected.color, and .active.item.selected.color.
  value: {
    ...theme.typography.emphasized.display.large,
    textAlign: 'center',

    variants: {
      active: {
        true: { color: theme.scheme.primary },
        false: { color: theme.scheme.onSurface },
      },
      error: {
        true: { color: theme.scheme.error },
        false: {},
      },
    },
  },

  // The same text as `value`, without a line height, which moves a text input's text off center on iOS.
  input: {
    width: '100%',
    height: '100%',
    padding: 0,
    textAlign: 'center',
    fontFamily: theme.typography.emphasized.display.large.fontFamily,
    fontSize: theme.typography.emphasized.display.large.fontSize,
    fontWeight: theme.typography.emphasized.display.large.fontWeight,
    letterSpacing: theme.typography.emphasized.display.large.letterSpacing,

    variants: {
      active: {
        true: { color: theme.scheme.primary },
        false: { color: theme.scheme.onSurface },
      },
      error: {
        true: { color: theme.scheme.error },
        false: {},
      },
    },
  },
}));

const periodStyles = StyleSheet.create((theme) => ({
  // md.comp.time-pickers.period-selector.selected.container.color and .unselected.
  container: {
    height: PERIOD_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',

    variants: {
      orientation: {
        vertical: { width: PERIOD_WIDTH },
        horizontal: { width: PERIOD_WIDTH_HORIZONTAL },
      },
      selected: {
        true: { backgroundColor: theme.scheme.primaryContainer },
        false: { backgroundColor: theme.scheme.surfaceContainerLowest },
      },
    },
  },

  // md.comp.time-pickers.period-selector.selected.label-text.color and .unselected.
  label: {
    textAlign: 'center',

    variants: {
      selected: {
        true: { color: theme.scheme.onPrimaryContainer },
        false: { color: theme.scheme.onSurfaceVariant },
      },
    },
  },

  // md.comp.time-pickers.period-selector.selected.label-text.type: the emphasized title medium.
  labelSelected: {
    ...theme.typography.emphasized.title.medium,
  },
}));

const dialStyles = StyleSheet.create((theme) => ({
  wrapper: {
    alignItems: 'center',
  },

  root: {
    width: DIAL_SIZE,
    height: DIAL_SIZE,
  },

  // md.comp.time-pickers.dial.face.container.color.
  face: {
    width: DIAL_SIZE,
    height: DIAL_SIZE,
    backgroundColor: theme.scheme.surfaceContainerLowest,
  },

  // Covers the face and turns around its center, carrying the track and the handle.
  hand: {
    ...StyleSheet.absoluteFillObject,
  },

  // md.comp.time-pickers.dial.selector.track.color.
  track: {
    position: 'absolute',
    left: DIAL_CENTER - TRACK_WIDTH / 2,
    top: DIAL_CENTER - OUTER_RADIUS,
    width: TRACK_WIDTH,
    height: OUTER_RADIUS,
    transformOrigin: 'bottom',
    backgroundColor: theme.scheme.primary,
  },

  // md.comp.time-pickers.dial.selector.handle.container.color.
  handle: {
    position: 'absolute',
    left: DIAL_CENTER - HANDLE_SIZE / 2,
    top: DIAL_CENTER - OUTER_RADIUS - HANDLE_SIZE / 2,
    width: HANDLE_SIZE,
    height: HANDLE_SIZE,
    borderRadius: HANDLE_SIZE / 2,
    backgroundColor: theme.scheme.primary,
  },

  // md.comp.time-pickers.dial.selector.center.container.color.
  center: {
    position: 'absolute',
    left: DIAL_CENTER - CENTER_SIZE / 2,
    top: DIAL_CENTER - CENTER_SIZE / 2,
    width: CENTER_SIZE,
    height: CENTER_SIZE,
    borderRadius: CENTER_SIZE / 2,
    backgroundColor: theme.scheme.primary,
  },

  // Centered, then moved by a transform. React Native swaps `left` for `start` in a right-to-left root, which
  // would mirror the labels away from the hand. A centered box is the same either way, and a transform is not
  // mirrored.
  number: (x: number, y: number) => ({
    position: 'absolute',
    left: DIAL_CENTER - HANDLE_SIZE / 2,
    top: DIAL_CENTER - HANDLE_SIZE / 2,
    transform: [{ translateX: x }, { translateY: y }],
    width: HANDLE_SIZE,
    height: HANDLE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  }),

  // md.comp.time-pickers.dial.hour.label-text.type. The color is animated, so it is not set here.
  numberText: {
    ...theme.typography.body.large,
    textAlign: 'center',
  },
}));

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

TimePicker.displayName = 'TimePicker';
TimePickerTrigger.displayName = 'TimePickerTrigger';
TimePickerClose.displayName = 'TimePickerClose';
TimePickerConfirm.displayName = 'TimePickerConfirm';
TimePickerView.displayName = 'TimePickerView';
TimePickerSession.displayName = 'TimePickerSession';
TimePickerBody.displayName = 'TimePickerBody';
TimePickerSelectors.displayName = 'TimePickerSelectors';
TimePickerFields.displayName = 'TimePickerFields';
TimePickerHour.displayName = 'TimePickerHour';
TimePickerMinute.displayName = 'TimePickerMinute';
TimeField.displayName = 'TimeField';
TimePickerSeparator.displayName = 'TimePickerSeparator';
TimePickerPeriod.displayName = 'TimePickerPeriod';
TimePickerPeriodItem.displayName = 'TimePickerPeriodItem';
TimePickerDial.displayName = 'TimePickerDial';
ClockDial.displayName = 'ClockDial';
DialNumber.displayName = 'DialNumber';
TimePickerError.displayName = 'TimePickerError';
TimePickerActions.displayName = 'TimePickerActions';
TimePickerModeToggle.displayName = 'TimePickerModeToggle';

export type {
  TimePickerActionsProps,
  TimePickerBodyProps,
  TimePickerCloseProps,
  TimePickerConfirmProps,
  TimePickerDialProps,
  TimePickerErrorProps,
  TimePickerField,
  TimePickerFieldsProps,
  TimePickerHourProps,
  TimePickerMinuteProps,
  TimePickerMode,
  TimePickerModeToggleProps,
  TimePickerOrientation,
  TimePickerPeriodItemProps,
  TimePickerPeriodProps,
  TimePickerPeriodValue,
  TimePickerProps,
  TimePickerSelectorsProps,
  TimePickerSeparatorProps,
  TimePickerTriggerProps,
  TimePickerViewProps,
  TimeValue,
};
export {
  TimePicker,
  TimePickerActions,
  TimePickerBody,
  TimePickerClose,
  TimePickerConfirm,
  TimePickerDial,
  TimePickerError,
  TimePickerFields,
  TimePickerHour,
  TimePickerMinute,
  TimePickerModeToggle,
  TimePickerPeriod,
  TimePickerPeriodItem,
  TimePickerSelectors,
  TimePickerSeparator,
  TimePickerTrigger,
  TimePickerView,
  useTimePicker,
  useTimePickerView,
};
