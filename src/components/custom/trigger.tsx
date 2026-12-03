import { Pressable, type PressableProps, type TapEvent } from '@/components/custom/pressable';
import { Slot } from '@/components/custom/slot';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type PressTriggerProps = PressableProps & {
  /**
   * Renders the one child as the trigger, with the press and the other props merged into it through `Slot`,
   * instead of a `Pressable` around the children. The child must spread its unknown props onto its root,
   * as `Button` and `IconButton` do.
   * @default false
   */
  asChild?: boolean;

  /** What the part does: open, close, confirm or toggle. It runs after the `onPress` on the part. */
  action: () => void;
};

// ---------------------------------------------------------------------------
// PressTrigger
// ---------------------------------------------------------------------------

/**
 * The shared body of a trigger part (`DialogTrigger`, `DatePickerConfirm`, `DrawerTrigger`): the host says
 * what a press does, and the consumer says what is pressed.
 *
 * The press order is the child's own `onPress` (with `asChild`), then the part's `onPress`, then `action`.
 * ARIA props such as `aria-expanded` pass through to whichever is rendered.
 *
 * @example
 * ```tsx
 * <PressTrigger asChild={asChild} aria-expanded={open} action={() => setOpen(true)} {...props}>
 *   {children}
 * </PressTrigger>
 * ```
 */
function PressTrigger({ asChild = false, action, onPress, children, ...props }: PressTriggerProps) {
  const handlePress = (e: TapEvent) => {
    onPress?.(e);
    action();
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

PressTrigger.displayName = 'PressTrigger';

export type { PressTriggerProps };
export { PressTrigger };
