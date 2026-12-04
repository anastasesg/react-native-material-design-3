# Text Field — Implementation Reference

> Text fields let people enter text. This document describes the library's `TextField` implementation, its API, its motion, and how it maps to the M3 spec.

Source: [`src/components/ui/text-field.tsx`](../../src/components/ui/text-field.tsx) · Example screen: [`example/app/(main)/components/text-field.tsx`](../../example/app/(main)/components/text-field.tsx) · Local spec: [`docs/spec/components/text-fields.md`](../spec/components/text-fields.md)

Building blocks: [`Pressable`](../building-blocks/pressable.md), [`ambients`](../building-blocks/ambients.md), [`context-and-hooks`](../building-blocks/context-and-hooks.md). Motion choices are explained in [`docs/stack-playbook.md`](../stack-playbook.md).

M3 Spec: [Overview](https://m3.material.io/components/text-fields/overview) · [Specs](https://m3.material.io/components/text-fields/specs) · [Guidelines](https://m3.material.io/components/text-fields/guidelines) · [Accessibility](https://m3.material.io/components/text-fields/accessibility)

---

## Composition Pattern

`TextField` is a compound component. The label, the leading and trailing slots and the prefix and suffix are children, never props:

```tsx
import { Icon } from 'react-native-material-design-3/ui/icon';
import {
  TextField,
  TextFieldContainer,
  TextFieldInput,
  TextFieldLabel,
  TextFieldLeading,
  TextFieldPrefix,
  TextFieldSuffix,
  TextFieldSupportingText,
} from 'react-native-material-design-3/ui/text-field';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';

<TextField variant="outlined" error={invalid}>
  <TextFieldContainer>
    <TextFieldLeading>
      <Icon name="payments" />
    </TextFieldLeading>
    <TextFieldPrefix>$</TextFieldPrefix>
    <TextFieldInput value={amount} onChangeText={setAmount} keyboardType="numeric" />
    <TextFieldSuffix>USD</TextFieldSuffix>
    <IconButton accessibilityLabel="Clear" onPress={() => setAmount('')}>
      <Icon name="cancel" />
    </IconButton>
    <TextFieldLabel>Amount</TextFieldLabel>
  </TextFieldContainer>
  <TextFieldSupportingText>Required</TextFieldSupportingText>
</TextField>;
```

Nothing scans `children`. Parts that others depend on tell the field themselves, through context: the input says whether it holds text, the leading slot says how far it pushes the text, and the container says which color is behind the label.

### Sub-components

- `TextField` is the root. It owns the focus and value state and the label animation, and renders a column.
- `TextFieldContainer` is the box: container color, active indicator or outline, hover layer, and the row that holds everything else. A press focuses the input.
- `TextFieldLabel` is the label. Its text is its children. It is absolutely positioned, so it can sit anywhere in the container; put it last so it draws on top.
- `TextFieldLeading` and `TextFieldTrailing` are the decorative slots at the start and the end. A bare `Icon` in one takes the field's icon size and color and is hidden from the accessibility tree. For a pressable action, place an `IconButton` at the end of the container, outside the slots. A leading action is not supported.
- `TextFieldPrefix` and `TextFieldSuffix` are text before and after the input. They show while the field is focused or has text.
- `TextFieldInput` is the `TextInput`.
- `TextFieldSupportingText` sits under the container.

`useTextField()` returns the shared state. Sub-components must be used inside a `TextField`.

---

## Props

### TextFieldProps

- `variant` is `'filled'` (default) or `'outlined'`.
- `error` and `disabled` default to `false`.
- `style` applies to the wrapper around the container and the supporting text.

### TextFieldContainerProps

`Pressable` props except `disabled`, `style` and `onPress`. `style` applies to the container. A `backgroundColor` in it also becomes the color behind the floating label of the outlined variant, which has to cover the outline; without one the outlined notch uses the `surface` color.

### TextFieldInputProps

`TextInput` props except `editable`. `style` applies to the text input, after the field's own style. The field sets `editable` from `disabled` (a `readOnly` you pass overrides it), and wraps `onChangeText`, `onFocus` and `onBlur` so the label knows what is happening, calling yours after. A field that starts with text (`value` or `defaultValue`) is drawn with the label already floating. `placeholder` is shown only while the field is focused, because it would sit on top of the resting label.

A non-empty `value` or `defaultValue` counts as text, so the label floats for it.

### TextFieldLeadingProps and TextFieldTrailingProps

`children` is a bare `Icon`, and `style` applies to the slot's view.

---

## Variants

- `filled`: container color `surfaceContainerHighest`, extra-small top corners, a bottom active indicator that grows from 1dp to 2dp on focus.
- `outlined`: an outline that grows from 1dp to 3dp on focus, and a label that floats onto the top edge and cuts a notch in the outline.

The indicator and the label colors follow the state: rest, hover (pointer devices), focus, and error. Disabled content is `onSurface` at the disabled content opacity, and the outline at 0.12.

---

## Motion

Two shared values drive the field. `progress` (0 resting, 1 floating) runs on the fast spatial spring and moves the label. `focusProgress` runs on the effects spring and drives the indicator thickness and the focus colors. `progress` reacts to `focused` and `hasValue`, and `focusProgress` to `focused`, each in an effect, and both respect reduced motion through `useMotionConfig`.

The label animates no layout property: it moves and scales with transforms, and its colors and the outlined notch background are animated styles. It is laid out once at the body large size, and scales to the body small size (12 over 16) from its left edge while it moves, so no frame lays text out again. The resting position is the middle of the container, the filled floating position is 8dp from the top, and the outlined one is centered on the top edge.

The indicator and the outline animate a border width. That is a layout property, kept to an absolute view that nothing flows around.

---

## Ambients

`TextFieldContainer` sets `Defaults` for `iconButton` to small and standard (and disabled when the field is), with a margin that pulls the button to the end edge like the trailing slot. The `Defaults` sit on the row only, so the supporting text and anything around the field keep their own look. A prop on an icon button still wins.

`TextFieldLeading` and `TextFieldTrailing` each publish one `HostFrame` with the [`Content`](../building-blocks/ambients.md#content) of their icon: 24dp in `onSurfaceVariant`, `error` for the trailing one while the field is in error, and dimmed `onSurface` while it is disabled.

`TextField` reads no `Edges` or `Selection`. The frame of each slot replaces the one outside, so what a group around the field gives does not reach the slot's content.

---

## Layout details

- The container is at least 56dp high, with 16dp padding at the sides. Icons sit 12dp from the edge (they pull 4dp out of the padding) with a 16dp gap to the text, as the spec draws them.
- A filled field puts its text 8dp above the bottom, under the floating label. An outlined field centers it.
- The container does not use `Surface`. The outlined label floats over the top edge, and `Surface` clips its content, so the shape is a static corner radius on a plain view. The text field also has no elevation, no shape morph, and no focus ring: its focus indicator is the active indicator.
- The hover layer is local to the filled container and draws hover only. `StateLayer` also tints on press, and a press on a text field is the start of typing.

---

## Accessibility

- The container is not an accessibility element itself (`accessible={false}`); the text input is.
- An `Icon` in `TextFieldLeading` or `TextFieldTrailing` is hidden from the accessibility tree; anything else placed in a slot is not. A trailing `IconButton` needs its own `accessibilityLabel`.
- The input takes its accessible name from the label: `TextFieldLabel` registers its text when its children are a string, and `TextFieldInput` uses it as `accessibilityLabel`. A non-string label does not register, so pass an `accessibilityLabel` to the input; one you pass always wins.

---

## Known limits

- Whether tapping the container reaches the input on every platform, with the container a `Pressable` around a `TextInput`, has not been exercised on a device.
- The error hover color of a trailing icon (`on-error-container`) is not applied.
- A trailing `IconButton` sits 4dp nearer the end edge through the `Defaults` margin, and has no gap of its own before the text, so the button's container sits 4dp from the text, and its glyph 12dp.
- A long label can run under a trailing icon, and a field with no label never shows its placeholder while unfocused.
- `TextFieldInput` takes no `ref`.
- The label's resting position assumes a 56dp container, so a multiline field keeps its label at the 56dp middle.
- Text areas and a character counter are not built.

<!-- docs-sync: 7c5b302b9f77 -->
