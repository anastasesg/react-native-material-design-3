import { Button } from 'react-native-material-design-3/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogHeadline,
  DialogView,
} from 'react-native-material-design-3/ui/dialog';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import {
  SideSheet,
  SideSheetClose,
  SideSheetContent,
  SideSheetHeader,
  SideSheetHeadline,
  SideSheetView,
} from 'react-native-material-design-3/ui/side-sheets';
import { Text } from 'react-native-material-design-3/ui/text';
import { Display, Hide, mq } from 'react-native-unistyles';

import { SettingsContent } from '@/components/settings/settings-content';

type SettingsPanelProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/** The settings as a side sheet from the expanded width and as a full-screen dialog below it. */
export function SettingsPanel({ open, onOpenChange }: SettingsPanelProps) {
  return (
    <>
      <Display mq={mq.only.width('expanded')}>
        <SideSheet open={open} onOpenChange={onOpenChange}>
          <SideSheetView accessibilityLabel="Settings">
            <SideSheetHeader>
              <SideSheetHeadline>Settings</SideSheetHeadline>
              <SideSheetClose asChild>
                <IconButton accessibilityLabel="Close settings">
                  <Icon name="close" />
                </IconButton>
              </SideSheetClose>
            </SideSheetHeader>
            <SideSheetContent>
              <SettingsContent onClose={() => onOpenChange(false)} />
            </SideSheetContent>
          </SideSheetView>
        </SideSheet>
      </Display>
      <Hide mq={mq.only.width('expanded')}>
        <Dialog open={open} onOpenChange={onOpenChange}>
          <DialogView variant="full-screen">
            <DialogHeader>
              <DialogClose asChild>
                <IconButton accessibilityLabel="Close settings">
                  <Icon name="close" />
                </IconButton>
              </DialogClose>
              <DialogHeadline>Settings</DialogHeadline>
              <DialogClose asChild>
                <Button>
                  <Text>Done</Text>
                </Button>
              </DialogClose>
            </DialogHeader>
            <DialogContent>
              <SettingsContent onClose={() => onOpenChange(false)} />
            </DialogContent>
          </DialogView>
        </Dialog>
      </Hide>
    </>
  );
}
