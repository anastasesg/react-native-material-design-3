import React from 'react';
import { View } from 'react-native';
import { Button } from 'react-native-material-design/ui/button';
import {
  Dialog,
  DialogActions,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogDivider,
  DialogHeader,
  DialogHeadline,
  DialogMedia,
  DialogTrigger,
  DialogView,
} from 'react-native-material-design/ui/dialog';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const schema = {
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['basic', 'full-screen'],
    default: 'basic',
  },
  icon: { type: 'symbol', label: 'Icon (basic)', optional: true, default: '' },
  headline: { type: 'text', label: 'Headline', default: 'Dialog title' },
  description: { type: 'text', label: 'Description', default: 'Dialog content goes here.' },
  divider: { type: 'switch', label: 'Divider', default: false },
  open: { type: 'switch', label: 'Open', default: false },
} as const satisfies ConfigSchema;

export default function DialogScreen() {
  const config = useConfig(schema);

  return (
    <View style={styles.screen}>
      <DemoPage
        schema={schema}
        config={config}
        renderPreview={(v) => (
          <Dialog open={v.open} onOpenChange={(next) => config.set('open', next)}>
            <DialogTrigger asChild>
              <Button>
                <Text>Show dialog</Text>
              </Button>
            </DialogTrigger>

            {v.variant === 'full-screen' ? (
              <DialogView variant="full-screen">
                <DialogHeader>
                  <DialogClose asChild>
                    <IconButton accessibilityLabel="Close dialog">
                      <Icon name="close" />
                    </IconButton>
                  </DialogClose>
                  <DialogHeadline>{v.headline}</DialogHeadline>
                  <DialogClose asChild>
                    <Button>
                      <Text>Save</Text>
                    </Button>
                  </DialogClose>
                </DialogHeader>
                {v.divider && <DialogDivider />}
                <DialogContent>
                  <DialogDescription>{v.description}</DialogDescription>
                </DialogContent>
              </DialogView>
            ) : (
              <DialogView>
                {v.icon !== '' && (
                  <DialogMedia>
                    <Icon name={v.icon} />
                  </DialogMedia>
                )}
                <DialogHeadline>{v.headline}</DialogHeadline>
                <DialogContent>
                  <DialogDescription>{v.description}</DialogDescription>
                </DialogContent>
                {v.divider && <DialogDivider />}
                <DialogActions>
                  <DialogClose asChild>
                    <Button>
                      <Text>Cancel</Text>
                    </Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button>
                      <Text>Confirm</Text>
                    </Button>
                  </DialogClose>
                </DialogActions>
              </DialogView>
            )}
          </Dialog>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
