import React from 'react';
import { View } from 'react-native';
import { Button, ButtonLabel } from 'react-native-material-design/ui/button';
import {
  Dialog,
  DialogActions,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogDivider,
  DialogHeader,
  DialogHeadline,
  DialogIcon,
  DialogTrigger,
  DialogView,
} from 'react-native-material-design/ui/dialog';
import { IconButton, IconButtonIcon } from 'react-native-material-design/ui/icon-button';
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
        title="Dialogs"
        description="Provide important prompts in a user flow"
        schema={schema}
        config={config}
        renderPreview={(v) => (
          <Dialog open={v.open} onOpenChange={(next) => config.set('open', next)}>
            <DialogTrigger asChild>
              <Button>
                <ButtonLabel>Show dialog</ButtonLabel>
              </Button>
            </DialogTrigger>

            {v.variant === 'full-screen' ? (
              <DialogView variant="full-screen">
                <DialogHeader>
                  <DialogClose asChild>
                    <IconButton accessibilityLabel="Close dialog">
                      <IconButtonIcon name="close" />
                    </IconButton>
                  </DialogClose>
                  <DialogHeadline>{v.headline}</DialogHeadline>
                  <DialogClose asChild>
                    <Button>
                      <ButtonLabel>Save</ButtonLabel>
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
                {v.icon !== '' && <DialogIcon name={v.icon} />}
                <DialogHeadline>{v.headline}</DialogHeadline>
                <DialogContent>
                  <DialogDescription>{v.description}</DialogDescription>
                </DialogContent>
                {v.divider && <DialogDivider />}
                <DialogActions>
                  <DialogClose asChild>
                    <Button>
                      <ButtonLabel>Cancel</ButtonLabel>
                    </Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button>
                      <ButtonLabel>Confirm</ButtonLabel>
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
