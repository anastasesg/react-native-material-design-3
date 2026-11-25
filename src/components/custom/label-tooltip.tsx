import type { ReactElement } from 'react';

import { Tooltip, TooltipSupportingText, TooltipTrigger, TooltipView } from '@/components/ui/tooltips';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type LabelTooltipProps = {
  /** The tooltip's text. Without it, the child renders on its own. */
  tooltip?: string;

  /** The element the tooltip labels. It must take `ref` and spread its unknown props onto its root. */
  children: ReactElement;
};

// ---------------------------------------------------------------------------
// LabelTooltip
// ---------------------------------------------------------------------------

/**
 * The body of the `tooltip` shortcut on `IconButton`, `FAB` and `ExtendedFAB`: a plain tooltip around the
 * element it labels. It adds no view of its own, so the element lays out as it does without a tooltip.
 *
 * A rich or customized tooltip is composed by the consumer from the parts in `ui/tooltips`.
 *
 * @example
 * ```tsx
 * <LabelTooltip tooltip={tooltip}>
 *   <Pressable ref={ref}>{children}</Pressable>
 * </LabelTooltip>
 * ```
 */
function LabelTooltip({ tooltip, children }: LabelTooltipProps) {
  if (!tooltip) return children;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipView>
        <TooltipSupportingText>{tooltip}</TooltipSupportingText>
      </TooltipView>
    </Tooltip>
  );
}

LabelTooltip.displayName = 'LabelTooltip';

export type { LabelTooltipProps };
export { LabelTooltip };
