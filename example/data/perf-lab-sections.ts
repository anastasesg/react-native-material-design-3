export const SECTIONS = ['buttons', 'list', 'list-plain', 'list-bare', 'groups', 'split', 'menu'] as const;
export type SectionId = (typeof SECTIONS)[number];

export const BUTTON_COUNT = 100;
export const LIST_COUNT = 50;
export const GROUP_LABELS = ['Day', 'Week', 'Month', 'Year', 'Decade'] as const;
export const MENU_LABELS = [
  'Cut',
  'Copy',
  'Paste',
  'Share',
  'Rename',
  'Duplicate',
  'Move',
  'Archive',
  'Delete',
  'Info',
] as const;

/** Printed with the numbers: the memoized and the plain list are two different cases. Set by the list section. */
export const listMode = { memoizedRows: false };

/** Gap between two presses of "Run list actions", long enough for the layout effects and `onLayout` to settle. */
export const ACTION_GAP_MS = 150;

/** What the screen mounts: every section, one of them, or nothing (B11). */
export type ViewId = SectionId | 'all' | 'none';
export const VIEWS: readonly ViewId[] = ['none', 'all', ...SECTIONS];

/** One run of "Measure sections" per view, `all` last. Three rounds show the spread. */
export const MEASURE_VIEWS: readonly ViewId[] = [...SECTIONS, 'all'];
export const MEASURE_ROUNDS = 3;
/** Long enough for a native unmount, and for a section to mount, run its effects and settle after its nested update. */
export const UNMOUNT_WAIT_MS = 600;
export const SETTLE_MS = 2500;
export const SETTLE_ALL_MS = 5000;
