# Tooltips — Implementation Reference

> A tooltip is a short label or explanation that hangs from an element. This document describes the library's `Tooltip` implementation, its API, and how it maps to the M3 spec.

Source: [`src/components/ui/tooltips.tsx`](../../src/components/ui/tooltips.tsx) · Example screen: [`example/app/(main)/components/tooltip.tsx`](../../example/app/(main)/components/tooltip.tsx) · Local spec: [`docs/spec/components/tooltips.md`](../spec/components/tooltips.md)

Building blocks: [`FloatingLayer`](../building-blocks/floating-layer.md), [`Surface`](../building-blocks/surface.md), [`Slot`](../building-blocks/slot.md), [`ambients`](../building-blocks/ambients.md), [`context-and-hooks`](../building-blocks/context-and-hooks.md). Motion choices are explained in [`docs/stack-playbook.md`](../stack-playbook.md).

M3 Spec: [Overview](https://m3.material.io/components/tooltips/overview) · [Specs](https://m3.material.io/components/tooltips/specs) · [Guidelines](https://m3.material.io/components/tooltips/guidelines) · [Accessibility](https://m3.material.io/components/tooltips/accessibility)

---

## Composition Pattern

`Tooltip` owns the open state and draws nothing. A `TooltipTrigger` wraps the element the tooltip describes, and a `TooltipView` holds the content.

```tsx
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import {
  Tooltip,
  TooltipSupportingText,
  TooltipTrigger,
  TooltipView,
} from 'react-native-material-design-3/ui/tooltips';

<Tooltip>
  <TooltipTrigger asChild>
    <IconButton accessibilityLabel="Settings">
      <Icon name="settings" />
    </IconButton>
  </TooltipTrigger>
  <TooltipView>
    <TooltipSupportingText>Settings</TooltipSupportingText>
  </TooltipView>
</Tooltip>;
```

### The `tooltip` shortcut

[`IconButton`](./icon-button.md#tooltip), [`FAB`](./fab.md) and [`ExtendedFAB`](./extended-fab.md) take a `tooltip` string that draws the plain tooltip above for you, through the internal `LabelTooltip` (`src/components/custom/label-tooltip.tsx`):

```tsx
<IconButton tooltip="Settings">
  <Icon name="settings" />
</IconButton>
```

Compose the parts yourself for a rich tooltip or to set a `TooltipView` prop. Use one or the other on a button.

### Rich tooltips

A rich tooltip adds a subhead and up to two actions:

```tsx
<Tooltip variant="rich" persistent>
  <TooltipTrigger asChild>
    <Button>
      <Text>Share</Text>
    </Button>
  </TooltipTrigger>
  <TooltipView>
    <TooltipSubhead>New sharing</TooltipSubhead>
    <TooltipSupportingText>Send albums to anyone.</TooltipSupportingText>
    <TooltipActions>
      <Button onPress={learnMore}>
        <Text>Learn more</Text>
      </Button>
    </TooltipActions>
  </TooltipView>
</Tooltip>
```

### Sub-components

- `Tooltip` owns the open state, the dismiss timer and the trigger's measurements.
- `TooltipTrigger` is the element the tooltip describes and is placed against. With `asChild` the child is the trigger and no view is added, so it works as a direct child of a [`ButtonGroup`](./button-group.md). Without it, the part is a plain pressable around its children.
- `TooltipView` is the floating container. It renders nothing while the tooltip is closed.
- `TooltipSubhead` is the title of a rich tooltip.
- `TooltipSupportingText` is the text of either variant. In a plain tooltip it is limited to three lines.
- `TooltipActions` is the button row of a rich tooltip.

Every part must be inside a `Tooltip` and throws otherwise. `useTooltip()` gives a custom part the same state.

---

## Props

### TooltipProps

| Prop           | Type                      | Default   | Description                                                                  |
| -------------- | ------------------------- | --------- | ---------------------------------------------------------------------------- |
| `variant`      | `'plain' \| 'rich'`       | `'plain'` | A label, or an explanation with an optional subhead and actions               |
| `open`         | `boolean`                 | —         | Controlled open state. Provide `onOpenChange` too                            |
| `defaultOpen`  | `boolean`                 | `false`   | Initial open state when uncontrolled                                         |
| `onOpenChange` | `(open: boolean) => void` | —         | Called when the tooltip opens or closes                                      |
| `persistent`   | `boolean`                 | `false`   | Rich only. Toggles on press and stays until the user engages elsewhere       |

### TooltipTriggerProps

`PressableProps` plus `asChild` (default `false`). Handlers on the child, on the part and the tooltip's own all run. With `asChild`, the child must take `ref` and spread its unknown props onto its root, as `Button`, `IconButton` and `FAB` do.

### TooltipViewProps

| Prop           | Type                   | Default                             | Description                                             |
| -------------- | ---------------------- | ----------------------------------- | ------------------------------------------------------- |
| `placement`    | `'top' \| 'bottom'`    | `'top'` plain, `'bottom'` rich      | The preferred side of the trigger                       |
| `offset`       | `number`               | `4` plain, `8` rich                 | The gap to the trigger, in dp                           |
| `style`        | `StyleProp<ViewStyle>` | —                                   | Style for the tooltip's surface                         |
| `dismissLabel` | `string`               | `'Close tooltip'`                   | Native only: the label of the area that closes it       |
| `children`     | `ReactNode`            | —                                   | The tooltip's parts                                     |

### Text and actions

`TooltipSubhead` and `TooltipSupportingText` take `TextProps` without `variant` and `size`, which the tooltip sets. `TooltipActions` takes `ViewProps`.

---

## Opening and closing

### Transient (the default)

- It opens on a long press (native and touch), or on hover and keyboard focus (web). A click or a tap that focuses the trigger does not open it.
- It closes 1.5 seconds after the long press ends, or after the pointer and the focus have left both the trigger and the tooltip. Moving onto the tooltip keeps it open.
- A press on the trigger closes it at once.

### Persistent (rich only)

- A press on the trigger toggles it. Hover and long press do not open it, and there is no timer.
- It closes on a press elsewhere.
- Use `defaultOpen` with it to introduce a feature when a page loads.
- M3 says not to use a persistent tooltip on an icon button. The library cannot tell what the trigger is, so it does not enforce this.

### Both

- On native, a press outside the tooltip or the hardware back button closes it. On web, a press outside the tooltip and the trigger, Escape or a scroll outside the tooltip does.
- Opening a tooltip from its trigger closes any other open one. A tooltip opened through `open` or `defaultOpen` closes none.
- No timer runs for a tooltip until the user has been on it or its trigger, so one opened through `open` or `defaultOpen` waits.
- A press on an action does not close the tooltip. Control `open`, or call `hide` from `useTooltip()` in a component of your own.

---

## Placement

The tooltip takes the preferred side of the trigger. It takes the other side when it fits only there, and the roomier one when it fits on neither. It stays 8dp inside the safe area.

- A plain tooltip is centered on its trigger.
- A rich tooltip goes diagonally off the trigger's end side (right in LTR), or off its start side when it does not fit, and is centered when neither fits.

In an [app bar](./app-bar.md), `AppbarLeading` and `AppbarActions` set `Defaults.tooltip.placement` to `'bottom'`. A `placement` prop wins.

M3 asks for a 4dp gap under a trigger with a visible edge and 8dp under one without, such as bare text. The tooltip cannot tell which it has, so set `offset={8}` for the second.

---

## Ambients

- `TooltipView` reads `Defaults.tooltip.placement`.
- `TooltipView` publishes an empty `HostFrame` for its content, which replaces the frame above it, so a tooltip opened from a button in a group does not take the group's corners or selection, or the button's icon and text styles.
- `TooltipView` also clears [`DriveInteraction`](../building-blocks/pressable.md#hoisting-progress) for its whole layer. Without that, a standard button group's press progress would reach the layer's own pressables, and a press outside the tooltip would move the button.
- `TooltipActions` sets `Defaults.button` to the text variant at the small size. A prop on a button still wins.

---

## Motion

[`FloatingLayer`](../building-blocks/floating-layer.md) owns mount and exit through `useOverlayPresence`, so reduced motion applies. `TooltipView` reads `useOverlay()`: opacity follows `fade` (the effects spring, clamped), and the scale runs from 0.8 to 1 on `progress` (the spatial spring), from the side nearest the trigger. It stays hidden until the trigger and the tooltip have been measured.

---

## Measurements and colors

| Part              | Plain                                       | Rich                                         |
| ----------------- | ------------------------------------------- | -------------------------------------------- |
| Container color   | `inverseSurface`                            | `surfaceContainer`                           |
| Corner            | `xsmall` (4dp)                              | `medium` (12dp)                              |
| Elevation         | 0                                           | 2                                            |
| Padding           | 4dp vertical, 8dp horizontal                | 12dp top, 8dp bottom, 16dp horizontal        |
| Size              | at least 40×24dp, at most 320dp wide        | 200–320dp wide                               |
| Subhead           | —                                           | `title-small`, `onSurfaceVariant`            |
| Supporting text   | `body-small`, `inverseOnSurface`, 3 lines   | `body-medium`, `onSurfaceVariant`            |
| Actions           | —                                           | small text buttons (`label-large`, `primary`) |

M3 caps a plain tooltip at 56dp high. The library limits it to three lines instead, which is 56dp at the default font size and grows with a larger one.

M3 gives no values for the rich tooltip's widths, the space between its parts, its gap to the trigger or the alignment of its actions. The library uses 200–320dp, 4dp under the subhead, 12dp above the actions, an 8dp gap and end-aligned actions.

---

## Accessibility

- The tooltip has the `tooltip` role.
- On web, the trigger's `aria-describedby` points at the tooltip while it is open.
- The tooltip is a polite live region, which Android announces.
- A tooltip does not name its trigger. An icon-only trigger still needs an `accessibilityLabel`.

---

## Known limits

- On native the tooltip sits in an RN `Modal`: while it is open, a press outside it only closes it, and a screen reader's focus can move into it. A portal host would lift this, and the library has none yet.
- Hover and keyboard focus do not open a tooltip on native, because the `Modal` would take both away from the trigger.
- On web the tooltip is added at the end of the page, so Tab may not go straight from the trigger to an action. A scroll outside the tooltip closes it.
- A disabled trigger opens no tooltip.
- A trigger child that is not built on the library's `Pressable` has no `onLongPressOut`, so after a long press its tooltip stays until a press elsewhere.
- There is no delay before a hover opens a tooltip.
- With the `tooltip` shortcut, a button is remounted when its tooltip text appears or disappears, as on a toggle FAB with `selectedTooltip` and no `tooltip`. Web keyboard focus and the release animation of that press are then lost. Give both states a text, or neither, to avoid it.
- Nothing here has been run on a device or in a browser: whether a long press survives the `Modal` opening, the Android status bar offset, RTL placement, hover and focus on web and screen reader output are all unchecked.

<!-- docs-sync: ffe1724f6c2a -->
