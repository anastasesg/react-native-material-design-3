import type { ButtonShape, ButtonSize, ButtonVariant } from '@/components/ui/button';
import { createAmbient, mergePerKey } from '@/utilities/create-ambient';

/**
 * What a subtree can default, keyed by component. A component adds its key when its first consumer is
 * migrated; `iconButton` and `fab` are not registered yet. Type-only imports, so this file never
 * creates a runtime cycle with a component.
 */
type ComponentDefaults = {
  button: { size?: ButtonSize; variant?: ButtonVariant; shape?: ButtonShape };
};

/**
 * Subtree defaults per component. A prop at the call site wins over a default, and a default wins
 * over the component's own.
 *
 * Merging is per component key, then per field, so two nested providers can set different fields of
 * the same component. Components never reset `Defaults`: subtree-wide is the point, so a default set
 * by a dialog also reaches a button inside a card inside it.
 *
 * Name this ambient `Defaults`, not `Theme`: it carries props, not tokens.
 *
 * @example
 * ```tsx
 * <Defaults value={{ button: { size: 'large' } }}>
 *   <Button>…</Button>                     // large
 *   <Button size="small">…</Button>        // small: the prop wins
 * </Defaults>
 * ```
 */
const [Defaults, useDefaults] = createAmbient<ComponentDefaults>('Defaults', mergePerKey);

export type { ComponentDefaults };
export { Defaults, useDefaults };
