import { BottomSheet, BottomSheetTrigger } from 'react-native-material-design-3/ui/bottom-sheet';
import { Button } from 'react-native-material-design-3/ui/button';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { SideSheet, SideSheetTrigger } from 'react-native-material-design-3/ui/side-sheets';
import { Text } from 'react-native-material-design-3/ui/text';

// ---------------------------------------------------------------------------
// Previews for the Sheets section of the home
// ---------------------------------------------------------------------------

/** Closed: an open sheet is anchored to the window, which a card cannot hold, so the card shows its trigger. */

export function BottomSheetPreview() {
  return (
    <BottomSheet>
      <BottomSheetTrigger asChild>
        <Button variant="tonal">
          <Icon name="share" />
          <Text>Share</Text>
        </Button>
      </BottomSheetTrigger>
    </BottomSheet>
  );
}

export function SideSheetPreview() {
  return (
    <SideSheet>
      <SideSheetTrigger asChild>
        <Button variant="tonal">
          <Icon name="tune" />
          <Text>Filters</Text>
        </Button>
      </SideSheetTrigger>
    </SideSheet>
  );
}
