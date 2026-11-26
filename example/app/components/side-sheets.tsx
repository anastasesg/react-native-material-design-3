import { View } from 'react-native';
import { Button } from 'react-native-material-design/ui/button';
import { Divider } from 'react-native-material-design/ui/divider';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';
import {
  SideSheet,
  SideSheetActions,
  SideSheetBack,
  SideSheetClose,
  SideSheetContent,
  SideSheetHeader,
  SideSheetHeadline,
  SideSheetTrigger,
  SideSheetView,
} from 'react-native-material-design/ui/side-sheets';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const schema = {
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['standard', 'modal'],
    default: 'modal',
  },
  headline: { type: 'text', label: 'Headline', default: 'Filters' },
  closeButton: { type: 'switch', label: 'Close button', default: true },
  backButton: { type: 'switch', label: 'Back button', default: false },
  showActions: { type: 'switch', label: 'Actions', default: false },
  actionDivider: { type: 'switch', label: 'Action divider', default: false },
} as const satisfies ConfigSchema;

export default function SideSheetsScreen() {
  const config = useConfig(schema);
  const v = config.values;
  const isModal = v.variant === 'modal';

  return (
    <SideSheet>
      {/* A row, so a standard sheet narrows the page beside it. */}
      <View style={styles.screen}>
        <DemoPage
          schema={schema}
          config={config}
          renderPreview={() => (
            <SideSheetTrigger asChild>
              <Button>
                <Text>Show side sheet</Text>
              </Button>
            </SideSheetTrigger>
          )}
        />
        <SideSheetView variant={v.variant} accessibilityLabel={v.headline || undefined}>
          <SideSheetHeader>
            {isModal && v.backButton ? (
              <SideSheetClose asChild>
                <SideSheetBack />
              </SideSheetClose>
            ) : null}
            <SideSheetHeadline>{v.headline}</SideSheetHeadline>
            {v.closeButton ? (
              <SideSheetClose asChild>
                <IconButton accessibilityLabel="Close side sheet">
                  <Icon name="close" />
                </IconButton>
              </SideSheetClose>
            ) : null}
          </SideSheetHeader>
          <SideSheetContent>
            <View style={styles.sheetContent}>
              <Text variant="body" size="medium" style={styles.sheetBody}>
                This is an example of content inside a side sheet.
              </Text>
              <Divider />
              <Text variant="body" size="medium" style={styles.sheetBody}>
                Side sheets can contain filters, details, or supplementary content.
              </Text>
            </View>
          </SideSheetContent>
          {v.showActions ? (
            <SideSheetActions showDivider={v.actionDivider}>
              <SideSheetClose asChild>
                <Button variant="text" size="small">
                  <Text>Cancel</Text>
                </Button>
              </SideSheetClose>
              <SideSheetClose asChild>
                <Button variant="filled" size="small">
                  <Text>Save</Text>
                </Button>
              </SideSheetClose>
            </SideSheetActions>
          ) : null}
        </SideSheetView>
      </View>
    </SideSheet>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
    flexDirection: 'row',
  },
  sheetContent: {
    gap: 16,
  },
  sheetBody: {
    color: theme.scheme.onSurfaceVariant,
  },
}));
