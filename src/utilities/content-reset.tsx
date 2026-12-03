import type React from 'react';

import { ContentAmbient } from '@/utilities/content';
import { EdgesAmbient } from '@/utilities/edges';
import { LayoutMotionAmbient } from '@/utilities/layout-motion';
import { SeamScopeReset } from '@/utilities/seam-scope';
import { SelectionAmbient } from '@/utilities/selection';

/**
 * Resets `Edges`, `Selection`, `Content`, `LayoutMotion` and the seam scope for a container's content. A card or a
 * sheet has no seam of its own to pass on: one opened from inside a button group stands alone, and a button in its
 * content never registers with that group. One opened from inside a button keeps its own text and icon styles, and
 * one opened from inside a rail does not move with the rail.
 *
 * `Defaults` is not reset, because it is meant for the whole subtree.
 */
function ContentReset({ children }: { children?: React.ReactNode }) {
  return (
    <EdgesAmbient reset value={{}}>
      <SelectionAmbient reset value={{}}>
        <ContentAmbient reset value={{}}>
          <LayoutMotionAmbient reset value={{}}>
            <SeamScopeReset>{children}</SeamScopeReset>
          </LayoutMotionAmbient>
        </ContentAmbient>
      </SelectionAmbient>
    </EdgesAmbient>
  );
}

ContentReset.displayName = 'ContentReset';

export { ContentReset };
