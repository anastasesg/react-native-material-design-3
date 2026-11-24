import React from 'react';
import { View } from 'react-native';
import { Button, ButtonLabel, type ButtonSize } from 'react-native-material-design/ui/button';
import { ButtonGroup } from 'react-native-material-design/ui/button-group';
import { IconButton, IconButtonIcon } from 'react-native-material-design/ui/icon-button';
import { Text } from 'react-native-material-design/ui/text';
import { createScope, type ScopePosition } from 'react-native-material-design/utilities/create-scope';
import { Defaults } from 'react-native-material-design/utilities/defaults';
import { type Edges, EdgesAmbient } from 'react-native-material-design/utilities/edges';
import { StyleSheet } from 'react-native-unistyles';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const schema = {
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['standard', 'connected'],
    default: 'standard',
  },
  size: {
    type: 'slider',
    label: 'Size',
    stops: ['xsmall', 'small', 'medium', 'large', 'xlarge'],
    default: 'medium',
  },
  shape: {
    type: 'select',
    label: 'Shape',
    options: ['rounded', 'square'],
    default: 'rounded',
  },
  disabled: { type: 'switch', label: 'Disabled', default: false },
  selectionMode: {
    type: 'select',
    label: 'Selection mode',
    options: ['single', 'multi'],
    default: 'single',
  },
  buttonCount: { type: 'number', label: 'Button count', min: 2, max: 6, default: 3 },
} as const satisfies ConfigSchema;

const ICONS = [
  'format_align_left',
  'format_align_center',
  'format_align_right',
  'format_align_justify',
  'format_indent_increase',
  'format_indent_decrease',
] as const;

function renderButtons(variant: string, count: number) {
  return Array.from({ length: count }, (_, i) =>
    variant === 'connected' ? (
      <IconButton key={i} variant="tonal" accessibilityLabel={ICONS[i % ICONS.length]}>
        <IconButtonIcon name={ICONS[i % ICONS.length]} />
      </IconButton>
    ) : (
      <Button key={i} variant={i === 0 ? 'filled' : i === 1 ? 'tonal' : 'outlined'}>
        <ButtonLabel>{`Option ${i + 1}`}</ButtonLabel>
      </Button>
    ));
}

// -----------------------------------------------------------------------------
// Scope prototype (B2 in docs/AMBIENTS_PLAN.md). Throwaway: B3 replaces it with the real ButtonGroup.
// Buttons inside a scope get their corners from `Edges` by position. `Button` knows nothing about the group.
// -----------------------------------------------------------------------------

const [PrototypeScope, usePrototypeItem] = createScope<{ size: ButtonSize }>('ScopePrototype');

/** Inner corner tokens of a connected group, at rest and pressed, per size (from button-group.tsx). */
function connectedEdges(position: ScopePosition, size: ButtonSize): Edges {
  const rest = size === 'large' ? 'large' : size === 'xlarge' ? 'largeIncreased' : 'small';
  const press = size === 'large' ? 'medium' : size === 'xlarge' ? 'large' : 'xsmall';
  return {
    seam: {
      start: position === 'middle' || position === 'last',
      end: position === 'first' || position === 'middle',
    },
    inner: { rest, press },
  };
}

function PrototypeItem({ children }: { children: React.ReactNode }) {
  const { position, onLayout, shared } = usePrototypeItem();
  const edges = React.useMemo(() => connectedEdges(position, shared.size), [position, shared.size]);
  return (
    <View onLayout={onLayout}>
      <EdgesAmbient value={edges}>{children}</EdgesAmbient>
    </View>
  );
}

function ScopePrototype({ size }: { size: ButtonSize }) {
  // Ids are keys, so a reverse moves views instead of re-creating them.
  const [ids, setIds] = React.useState([1, 2, 3]);
  const nextId = React.useRef(4);
  const defaults = React.useMemo(() => ({ button: { size } }), [size]);
  const shared = React.useMemo(() => ({ size }), [size]);

  return (
    <View style={prototypeStyles.root}>
      <Text variant="label" size="large">
        Scope prototype (B2)
      </Text>
      <Defaults value={defaults}>
        <PrototypeScope shared={shared}>
          <View style={prototypeStyles.row}>
            {ids.map((id) => (
              <PrototypeItem key={id}>
                <Button variant="tonal">
                  <ButtonLabel>{`Item ${id}`}</ButtonLabel>
                </Button>
              </PrototypeItem>
            ))}
          </View>
        </PrototypeScope>
      </Defaults>
      <View style={prototypeStyles.controls}>
        <Button size="xsmall" variant="outlined" onPress={() => setIds((prev) => [nextId.current++, ...prev])}>
          <ButtonLabel>Add first</ButtonLabel>
        </Button>
        <Button size="xsmall" variant="outlined" onPress={() => setIds((prev) => [...prev, nextId.current++])}>
          <ButtonLabel>Add last</ButtonLabel>
        </Button>
        <Button size="xsmall" variant="outlined" onPress={() => setIds((prev) => prev.slice(1))}>
          <ButtonLabel>Remove first</ButtonLabel>
        </Button>
        <Button size="xsmall" variant="outlined" onPress={() => setIds((prev) => [...prev].reverse())}>
          <ButtonLabel>Reverse</ButtonLabel>
        </Button>
      </View>
    </View>
  );
}

const prototypeStyles = StyleSheet.create({
  root: { gap: 12, alignItems: 'flex-start' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  controls: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});

export default function ButtonGroupsScreen() {
  const config = useConfig(schema);

  return (
    <DemoPage
      title="Button groups"
      description="Organize buttons and add interactions between them"
      schema={schema}
      config={config}
      renderPreview={(v) => (
        <>
          <ButtonGroup
            variant={v.variant}
            size={v.size}
            shape={v.shape}
            disabled={v.disabled}
            {...(v.variant === 'connected' ? { selectionMode: v.selectionMode } : {})}
          >
            {renderButtons(v.variant, v.buttonCount)}
          </ButtonGroup>
          <ScopePrototype size={v.size} />
        </>
      )}
    />
  );
}
