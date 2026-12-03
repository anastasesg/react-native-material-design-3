import type { SharedValue } from 'react-native-reanimated';

import type { ScopePosition, ScopeValue } from '@/utilities/create-scope';
import type { Edges } from '@/utilities/edges';
import type { SlotBox } from '@/utilities/host-frame';
import type { SelectionGroup } from '@/utilities/selection';

/**
 * How a slot lays out its item.
 *
 * - `connected`: the item grows to share the row.
 * - `standard`: the item hugs its content, and a press widens it while its neighbours give up the width.
 *   `grow` is the group's list of how many dp each item is widening by, by index, and `slack` is the most
 *   width a neighbour gives up.
 * - `plain`: the item only registers and gets its corners, as in a split button.
 */
type SeamLayout =
  { kind: 'connected' } | { kind: 'standard'; slack: number; grow: SharedValue<number[]> } | { kind: 'plain' };

/**
 * What a container puts in the scope for the buttons inside it. The buttons never see who provided it:
 * a button group, a split button and a consumer's own container all provide the same thing.
 */
type SeamShared = {
  layout: SeamLayout;
  /** The corners per position. A position left out has none, so the item keeps its own. */
  edges: Readonly<Partial<Record<ScopePosition, Edges>>>;
  /** The box of the button per position, for the button in that slot only (a split button's paddings differ per half). */
  slot?: Readonly<Partial<Record<ScopePosition, SlotBox>>>;
  /** `null` when the container manages no selection. */
  selection: SelectionGroup | null;
};

/** What the seam scope puts in the host frame: its store of registered buttons, and {@link SeamShared}. */
type SeamValue = ScopeValue<SeamShared>;

export type { SeamLayout, SeamShared, SeamValue };
