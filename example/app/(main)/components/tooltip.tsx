import React from 'react';
import { View } from 'react-native';
import { Button } from 'react-native-material-design-3/ui/button';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import { Text } from 'react-native-material-design-3/ui/text';
import {
  Tooltip,
  TooltipActions,
  TooltipSubhead,
  TooltipSupportingText,
  TooltipTrigger,
  TooltipView,
} from 'react-native-material-design-3/ui/tooltips';
import { StyleSheet } from 'react-native-unistyles';

import { DemoPage } from '@/components/demo/demo-page';
import type { ConfigSchema } from '@/data/config-types';
import { useConfig } from '@/hooks/use-config';
import { noop } from '@/utilities/noop';

const schema = {
  variant: { type: 'select', label: 'Variant', options: ['plain', 'rich'], default: 'plain' },
  persistent: { type: 'switch', label: 'Persistent (rich)', default: false },
  open: { type: 'switch', label: 'Open', default: false },
  placement: { type: 'select', label: 'Placement', options: ['auto', 'top', 'bottom'], default: 'auto' },
  offset: { type: 'select', label: 'Offset', options: ['auto', '4', '8', '16'], default: 'auto' },
  trigger: { type: 'select', label: 'Trigger (demo)', options: ['icon button', 'text button'], default: 'icon button' },
  disabled: { type: 'switch', label: 'Disabled trigger', default: false },
  subhead: { type: 'text', label: 'Subhead (rich)', default: 'Subhead' },
  supportingText: { type: 'text', label: 'Supporting text', default: 'Tooltip message' },
  actions: { type: 'select', label: 'Actions (rich)', options: ['none', 'one', 'two'], default: 'none' },
} as const satisfies ConfigSchema;

export default function TooltipsScreen() {
  const config = useConfig(schema);

  return (
    <DemoPage
      schema={schema}
      config={config}
      renderPreview={(v) => {
        const isRich = v.variant === 'rich';

        return (
          <View style={styles.row}>
            <Tooltip
              variant={v.variant}
              persistent={isRich && v.persistent}
              open={v.open}
              onOpenChange={(open) => config.set('open', open)}
            >
              <TooltipTrigger asChild>
                {v.trigger === 'icon button' ? (
                  <IconButton variant="outlined" accessibilityLabel="Info" disabled={v.disabled}>
                    <Icon name="info" />
                  </IconButton>
                ) : (
                  <Button variant="outlined" disabled={v.disabled}>
                    <Text>Details</Text>
                  </Button>
                )}
              </TooltipTrigger>
              <TooltipView
                placement={v.placement === 'auto' ? undefined : v.placement}
                offset={v.offset === 'auto' ? undefined : Number(v.offset)}
              >
                {isRich && v.subhead ? <TooltipSubhead>{v.subhead}</TooltipSubhead> : null}
                <TooltipSupportingText>{v.supportingText}</TooltipSupportingText>
                {isRich && v.actions !== 'none' ? (
                  <TooltipActions>
                    {v.actions === 'two' ? (
                      <Button onPress={() => config.set('open', false)}>
                        <Text>Dismiss</Text>
                      </Button>
                    ) : null}
                    <Button onPress={noop}>
                      <Text>Learn more</Text>
                    </Button>
                  </TooltipActions>
                ) : null}
              </TooltipView>
            </Tooltip>

            {/* A second tooltip, to see that opening one closes the other. It uses the `tooltip` shortcut. */}
            <IconButton variant="outlined" accessibilityLabel="Favorite" tooltip="Add to favorites">
              <Icon name="favorite" />
            </IconButton>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
});
