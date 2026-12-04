import { useState } from 'react';
import { View } from 'react-native';
import { Badge } from 'react-native-material-design-3/ui/badge';
import { Button } from 'react-native-material-design-3/ui/button';
import { Dialog, DialogTrigger } from 'react-native-material-design-3/ui/dialog';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import { Snackbar, SnackbarAction, SnackbarMessage } from 'react-native-material-design-3/ui/snackbar';
import { Text } from 'react-native-material-design-3/ui/text';
import { Tooltip, TooltipTrigger } from 'react-native-material-design-3/ui/tooltips';
import { StyleSheet } from 'react-native-unistyles';

// Previews of the Communication components for the All other components section of the home.
// Each is the component the way a consumer writes it, inside a `PreviewFrame` that makes it non-interactive.

export function BadgePreview() {
  return (
    <View style={styles.row}>
      <Badge size="small">
        <IconButton variant="standard" accessibilityLabel="Messages">
          <Icon name="mail" />
        </IconButton>
      </Badge>
      <Badge size="large" count={8}>
        <IconButton variant="standard" accessibilityLabel="Notifications">
          <Icon name="notifications" />
        </IconButton>
      </Badge>
    </View>
  );
}

/** Closed: an open dialog is anchored to the window, which a card cannot hold, so the card shows its trigger. */
export function DialogPreview() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="tonal">
          <Text>Show dialog</Text>
        </Button>
      </DialogTrigger>
    </Dialog>
  );
}

/** Closed: a snackbar is anchored to the window, which a card cannot hold, so the card shows what opens it. */
export function SnackbarPreview() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="tonal" onPress={() => setOpen(true)}>
        <Text>Show snackbar</Text>
      </Button>
      <Snackbar open={open} onOpenChange={setOpen}>
        <SnackbarMessage>Message archived</SnackbarMessage>
        <SnackbarAction onPress={() => setOpen(false)}>Undo</SnackbarAction>
      </Snackbar>
    </>
  );
}

/** Closed: an open tooltip is anchored to the window, which a card cannot hold, so the card shows its trigger. */
export function TooltipPreview() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <IconButton variant="outlined" accessibilityLabel="Settings">
          <Icon name="settings" />
        </IconButton>
      </TooltipTrigger>
    </Tooltip>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[300],
  },
}));
