// The option unions that `Defaults` and `Content` name. They live here so a utility never imports a component;
// each component file imports its own unions from here and re-exports them under the same names.

// =============================================================================
// Button
// =============================================================================

/** Button size — controls padding, gap, typography, and default shape tokens. */
type ButtonSize = 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge';

/** Button shape — 'rounded' (pill) or 'square' (size-dependent corner radius). */
type ButtonShape = 'rounded' | 'square';

/** Button variant — determines container color, elevation, and border treatment. */
type ButtonVariant = 'filled' | 'elevated' | 'tonal' | 'outlined' | 'text';

// =============================================================================
// Icon button
// =============================================================================

/** Icon button size — controls container dimensions, icon size, and padding. */
type IconButtonSize = 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge';

/** Icon button shape — 'rounded' (pill) or 'square' (size-dependent corner radius). */
type IconButtonShape = 'rounded' | 'square';

/** Icon button variant — determines container color and border treatment. */
type IconButtonVariant = 'filled' | 'outlined' | 'standard' | 'tonal';

// =============================================================================
// Chip
// =============================================================================

/**
 * Chip type, as the M3 spec names them.
 * - `'assist'`: a smart or automated action, like a button.
 * - `'filter'`: refines content, selectable, shows a checkmark when selected.
 * - `'input'`: a piece of user input, selectable.
 * - `'suggestion'`: a dynamically generated suggestion, like a button.
 */
type ChipType = 'assist' | 'filter' | 'input' | 'suggestion';

/** Chip container style: `'flat'` has an outline, `'elevated'` a raised container for busy backgrounds. */
type ChipElevation = 'flat' | 'elevated';

// =============================================================================
// FAB
// =============================================================================

/**
 * M3 FAB sizes:
 * - `'small'`   — 40×40dp (**deprecated**: use a larger size per M3 Expressive guidance)
 * - `'regular'` — 56×56dp (the standard "FAB" in Expressive nomenclature)
 * - `'medium'` — 80×80dp (recommended for most situations)
 * - `'large'`  — 96×96dp
 */
type FABSize =

    /** @deprecated M3 Expressive: "Not recommended — use a larger size." */
    'small' | 'regular' | 'medium' | 'large';

/**
 * M3 FAB color styles. Each determines the container, icon, and state layer colors.
 *
 * Container variants (`*Container`) use a tonal container with its `on*` content color.
 * Non-container variants use the role color directly (higher contrast, bolder presence).
 *
 * | Color              | Container               | Icon                    | State Layer            |
 * |--------------------|-------------------------|-------------------------|------------------------|
 * | primaryContainer   | primaryContainer        | onPrimaryContainer      | onPrimaryContainer     |
 * | secondaryContainer | secondaryContainer      | onSecondaryContainer    | onSecondaryContainer   |
 * | tertiaryContainer  | tertiaryContainer       | onTertiaryContainer     | onTertiaryContainer    |
 * | primary            | primary                 | onPrimary               | onPrimary              |
 * | secondary          | secondary               | onSecondary             | onSecondary            |
 * | tertiary           | tertiary                | onTertiary              | onTertiary             |
 * | surface            | surfaceContainerHigh    | primary                 | primary                |
 */
type FABColorStyle =

    | 'primaryContainer'
    | 'secondaryContainer'
    | 'tertiaryContainer'
    | 'primary'
    | 'secondary'
    | 'tertiary'
    /** @deprecated M3 Expressive: "No longer recommended." Use a container variant instead. */
    | 'surface';

// =============================================================================
// Tooltip
// =============================================================================

/** The side of its trigger a tooltip prefers. It takes the other side when it does not fit on this one. */
type TooltipPlacement = 'top' | 'bottom';

// =============================================================================
// Text
// =============================================================================

type TextVariant = 'label' | 'body' | 'title' | 'headline' | 'display';
type TextSize = 'small' | 'medium' | 'large';

// =============================================================================
// Exports
// =============================================================================

export type {
  ButtonShape,
  ButtonSize,
  ButtonVariant,
  ChipElevation,
  ChipType,
  FABColorStyle,
  FABSize,
  IconButtonShape,
  IconButtonSize,
  IconButtonVariant,
  TextSize,
  TextVariant,
  TooltipPlacement,
};
