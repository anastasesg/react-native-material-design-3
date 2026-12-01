import type { ViewProps } from 'react-native';
import { UnistylesRuntime } from 'react-native-unistyles';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type TabListKeyEvent = Parameters<NonNullable<ViewProps['onKeyDown']>>[0];

/** The direction a tab list runs in, which decides the arrow keys that move through it. */
type TabListOrientation = 'horizontal' | 'vertical';

/** What the tab list's DOM element offers on web. */
type TabListElement = {
  querySelectorAll: (selector: string) => ArrayLike<{ focus: (options?: { preventScroll?: boolean }) => void }>;
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const ARROW_KEYS: Record<TabListOrientation, { previous: string; next: string }> = {
  horizontal: { previous: 'ArrowLeft', next: 'ArrowRight' },
  vertical: { previous: 'ArrowUp', next: 'ArrowDown' },
};

function isTabListElement(node: unknown): node is TabListElement {
  return typeof node === 'object' && node !== null && 'querySelectorAll' in node;
}

/**
 * Web: the arrow keys move focus to the neighbouring tab, without wrapping around. Attach it to the `onKeyDown`
 * of the element with the `tablist` role, where key events bubble to from the tabs.
 */
function moveTabFocus(event: TabListKeyEvent, orientation: TabListOrientation) {
  const { key } = event.nativeEvent;
  const { previous, next } = ARROW_KEYS[orientation];
  if (key !== previous && key !== next) return;
  const list: unknown = event.currentTarget;
  if (!isTabListElement(list)) return;
  const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
  const index = tabs.findIndex((tab: unknown) => tab === event.target);
  if (index === -1) return;
  event.preventDefault();
  // A horizontal list runs right to left in RTL.
  const forward = (key === next) !== (orientation === 'horizontal' && UnistylesRuntime.rtl);
  tabs[index + (forward ? 1 : -1)]?.focus();
}

/**
 * Web: focuses the first tab in a tab list, without scrolling to it, because the list may still be sliding in
 * from outside a clipped frame. Does nothing where there is no DOM.
 */
function focusFirstTab(list: unknown) {
  if (!isTabListElement(list)) return;
  Array.from(list.querySelectorAll('[role="tab"]'))[0]?.focus({ preventScroll: true });
}

export type { TabListKeyEvent, TabListOrientation };
export { focusFirstTab, moveTabFocus };
