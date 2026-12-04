# Slot

> Renders its one child with a host's props merged in, so the host decides what a part does and the consumer decides what it is.

Source: [`src/components/custom/slot.tsx`](../../src/components/custom/slot.tsx)

---

## Purpose

A trigger is the part of a component that opens or toggles it: the button that opens a drawer, the anchor of a menu, the element a tooltip hangs from. The library should not decide what that element is. A consumer wants an icon button here, a text button there, a list item or a card somewhere else.

`Slot` lets a trigger do that. The trigger wraps what the consumer rendered and gives it the props it needs. This is `asChild`, as in shadcn and Radix.

`Slot` is the one place in the library that clones an element. Everything else passes state through context or an [ambient](./ambients.md), and `cloneElement` stays banned elsewhere by ESLint and by `scripts/check-components.sh`, which both exempt this file.

---

## Slot

```tsx
import { Icon } from 'react-native-material-design-3/ui/icon';
import { Slot } from 'react-native-material-design-3/custom/slot';

<Slot onPress={toggle} aria-expanded={open}>
  <IconButton accessibilityLabel="Menu">
    <Icon name="menu" />
  </IconButton>
</Slot>;
```

`Slot` takes any props and one element child. It returns the child with the props merged in:

- An event handler (`onPress`, `onLongPress`, `onHoverIn`) that both have runs the child's first, then the slot's. A disabled `Button` never calls its `onPress`, so a disabled child does not toggle.
- A `style` on both becomes an array with the slot's first, so the child's wins.
- A `ref` on both is composed. React 19 passes `ref` as a prop, so a child that takes `ref` as a prop (`Button`, `IconButton`, React Native's `Pressable`) works as it is.
- Any other prop is the child's when it has one, and the slot's otherwise.

With no element child, or a fragment, it warns in `__DEV__` and renders its children as they are.

---

## What a trigger passes

Most triggers pass the child `onPress` and `aria-expanded`, and nothing else. `TooltipTrigger` is the exception: a [tooltip](../components/tooltips.md) also needs the long press, hover and focus handlers, sets `aria-describedby` on web while it is open, and sets `aria-expanded` only when it is persistent. A trigger leaves an ARIA prop out rather than passing `undefined`, so it never replaces the one another trigger between it and the element sets.

- Give the child ARIA props, never `accessibilityState`. `Button` and `IconButton` spread their unknown props after their own `accessibilityState`, so a merged one would replace their `disabled` and `checked`. `aria-expanded` is a separate prop and leaves it alone.
- Never give the child an `accessibilityLabel`. A text button is named by its text, and a label from the trigger would replace it for a screen reader. The consumer labels an icon button, and `IconButton` warns in `__DEV__` when it has no label.

The child must spread the props it does not know onto its root view. The library's `Button` and `IconButton` do, and so does React Native's `Pressable`. A component of your own that does not will ignore what the trigger passes.

---

## Building a trigger

```tsx
import { type GestureResponderEvent, Pressable } from 'react-native';
import { Slot } from 'react-native-material-design-3/custom/slot';

function MenuTrigger({ asChild = false, onPress, children, ...props }: MenuTriggerProps) {
  const { open, setOpen } = useMenu();
  const handlePress = (e: GestureResponderEvent) => {
    setOpen(!open);
    onPress?.(e);
  };

  const Trigger = asChild ? Slot : Pressable;
  return (
    <Trigger accessibilityRole={asChild ? undefined : 'button'} aria-expanded={open} onPress={handlePress} {...props}>
      {children}
    </Trigger>
  );
}
```

Without `asChild` the trigger renders a plain pressable around its children. With it, the child is the trigger. Wrap one pressable: a card with two buttons would trigger from both.

Inside the library the triggers share this shape as `PressTrigger` (`src/components/custom/trigger.tsx`): the host passes `action`, which runs after the part's own `onPress`, and its ARIA props. It is internal, so it is not a package export. `DialogTrigger`, `DialogClose`, `SideSheetTrigger`, `SideSheetClose`, the trigger, close and confirm parts of `DatePicker` and `TimePicker`, `MenuTrigger`, `FABMenuTrigger`, `TooltipTrigger`, `NavigationDrawerTrigger`, `NavigationRailTrigger` and `DrawerTrigger` are built on it.

`DrawerTrigger`, in `navigation/drawer` and `navigation/expo/drawer`, is one of them:

```tsx
<AppbarLeading>
  <DrawerTrigger asChild>
    <IconButton accessibilityLabel="Menu">
      <Icon name="menu" />
    </IconButton>
  </DrawerTrigger>
</AppbarLeading>
```

<!-- docs-sync: a47dd5a1470f -->
