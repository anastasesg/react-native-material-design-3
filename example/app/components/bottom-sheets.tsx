import { View } from 'react-native';
import {
  BottomSheet,
  BottomSheetClose,
  BottomSheetContent,
  BottomSheetDragHandle,
  BottomSheetTrigger,
  BottomSheetView,
} from 'react-native-material-design/ui/bottom-sheet';
import { Button } from 'react-native-material-design/ui/button';
import { Divider } from 'react-native-material-design/ui/divider';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

// `fit` leaves `snapPoints` out, so the sheet takes its height from the content.
const SNAP_PRESETS: Record<string, number[] | undefined> = {
  fit: undefined,
  half: [0.5],
  'half+full': [0.5, 1],
  'third+two-thirds+full': [0.33, 0.66, 1],
};

/** Enough paragraphs to be taller than the window, to try scrolling and expanding. */
const LONG_CONTENT = Array.from({ length: 20 }, (_, index) => index + 1);

const schema = {
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['standard', 'modal'],
    default: 'modal',
  },
  snapPoints: {
    type: 'select',
    label: 'Snap points',
    options: ['fit', 'half', 'half+full', 'third+two-thirds+full'],
    default: 'fit',
  },
  defaultSnapIndex: {
    type: 'select',
    label: 'Default snap index',
    options: ['0', '1', '2'],
    default: '0',
  },
  dragHandle: { type: 'switch', label: 'Drag handle', default: true },
  closeButton: { type: 'switch', label: 'Close button', default: true },
  longContent: { type: 'switch', label: 'Long content', default: false },
} as const satisfies ConfigSchema;

export default function BottomSheetsScreen() {
  const config = useConfig(schema);
  const v = config.values;
  // A standard sheet has no scrim, so without a handle the close button is the only way to close it.
  const showClose = v.closeButton || (v.variant === 'standard' && !v.dragHandle);

  return (
    <BottomSheet>
      {/* A column, so a standard sheet shortens the page above it. */}
      <View style={styles.screen}>
        <DemoPage
          schema={schema}
          config={config}
          renderPreview={() => (
            <BottomSheetTrigger asChild>
              <Button>
                <Text>Show bottom sheet</Text>
              </Button>
            </BottomSheetTrigger>
          )}
        />
        <BottomSheetView
          variant={v.variant}
          snapPoints={SNAP_PRESETS[v.snapPoints]}
          defaultSnapIndex={Number(v.defaultSnapIndex)}
        >
          {v.dragHandle ? <BottomSheetDragHandle /> : null}
          <View style={styles.header}>
            <Text variant="title" size="medium">
              Sheet content
            </Text>
            {showClose ? (
              <BottomSheetClose asChild>
                <IconButton variant="standard" accessibilityLabel="Close bottom sheet">
                  <Icon name="close" />
                </IconButton>
              </BottomSheetClose>
            ) : null}
          </View>
          <BottomSheetContent>
            <View style={styles.sheetContent}>
              <Text variant="body" size="medium" style={styles.sheetBody}>
                This is an example of content inside a bottom sheet.
              </Text>
              <Divider />
              <Text variant="body" size="medium" style={styles.sheetBody}>
                Drag the handle to resize or swipe down to dismiss.
              </Text>
              {v.longContent
                ? LONG_CONTENT.map((line) => (
                    <Text key={line} variant="body" size="medium" style={styles.sheetBody}>
                      Paragraph {line}
                    </Text>
                  ))
                : null}
            </View>
          </BottomSheetContent>
        </BottomSheetView>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // As tall as the close button, so the row keeps its height without it.
    minHeight: 48,
    paddingStart: 24,
    paddingEnd: 12,
  },
  sheetContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 16,
  },
  sheetBody: {
    color: theme.scheme.onSurfaceVariant,
  },
}));
