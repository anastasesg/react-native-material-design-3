import React from 'react';
import { View } from 'react-native';
import { Button, ButtonLabel } from 'react-native-material-design/ui/button';
import {
  DatePicker,
  DatePickerActions,
  DatePickerBody,
  DatePickerClose,
  DatePickerConfirm,
  DatePickerDivider,
  DatePickerGrid,
  DatePickerHeader,
  DatePickerHeadline,
  DatePickerNav,
  DatePickerSupportingText,
  DatePickerTrigger,
  DatePickerView,
  DatePickerWeekdays,
} from 'react-native-material-design/ui/date-picker';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const DAY_MS = 24 * 60 * 60 * 1000;
/** How far the minimum and maximum sit from today. It is wider than the offset of the past and future initial dates, so they stay choosable. */
const RANGE_DAYS = 60;
const INITIAL_OFFSET_DAYS = 45;

const schema = {
  open: { type: 'switch', label: 'Open', default: false },
  supportingText: { type: 'text', label: 'Supporting text', default: 'Select date' },
  headlineOverride: { type: 'switch', label: 'Custom headline', default: false },
  restrictMinimum: { type: 'switch', label: 'Minimum date (60 days back)', default: false },
  restrictMaximum: { type: 'switch', label: 'Maximum date (60 days ahead)', default: false },
  initial: {
    type: 'select',
    label: 'Initial date',
    options: ['today', 'past', 'future'],
    default: 'today',
  },
  accessibilityLabel: { type: 'text', label: 'View accessibility label', default: 'Date picker' },
  scrimLabel: { type: 'text', label: 'Scrim label', default: 'Close date picker' },
  previousLabel: { type: 'text', label: 'Previous month label', default: 'Previous month' },
  nextLabel: { type: 'text', label: 'Next month label', default: 'Next month' },
} as const satisfies ConfigSchema;

type InitialDate = (typeof schema.initial.options)[number];

/** The date a person starts from: today, or 45 days either side of it. */
function getInitialDate(initial: InitialDate): Date {
  const offset = initial === 'past' ? -INITIAL_OFFSET_DAYS : initial === 'future' ? INITIAL_OFFSET_DAYS : 0;
  return new Date(Date.now() + offset * DAY_MS);
}

function formatDate(date: Date): string {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

export default function DatePickerScreen() {
  const config = useConfig(schema);
  const { initial } = config.values;
  // The one date, shared by the picker and the line under it. Choosing another initial date replaces it.
  const [date, setDate] = React.useState(() => getInitialDate(initial));
  const today = React.useMemo(() => new Date(), []);

  React.useEffect(() => {
    setDate(getInitialDate(initial));
  }, [initial]);

  return (
    <View style={styles.screen}>
      <DemoPage
        title="Date Pickers"
        description="Allow people to select a date from a calendar"
        schema={schema}
        config={config}
        renderPreview={(v) => (
          <View style={styles.preview}>
            <DatePicker
              open={v.open}
              onOpenChange={(next) => config.set('open', next)}
              value={date}
              onValueChange={setDate}
              minimumDate={v.restrictMinimum ? new Date(today.getTime() - RANGE_DAYS * DAY_MS) : undefined}
              maximumDate={v.restrictMaximum ? new Date(today.getTime() + RANGE_DAYS * DAY_MS) : undefined}
            >
              <DatePickerTrigger asChild>
                <Button>
                  <ButtonLabel>Pick a date</ButtonLabel>
                </Button>
              </DatePickerTrigger>
              <DatePickerView accessibilityLabel={v.accessibilityLabel} scrimLabel={v.scrimLabel}>
                <DatePickerHeader>
                  <DatePickerSupportingText>{v.supportingText}</DatePickerSupportingText>
                  {v.headlineOverride ? <DatePickerHeadline>Choose a day</DatePickerHeadline> : <DatePickerHeadline />}
                </DatePickerHeader>
                <DatePickerDivider />
                <DatePickerBody>
                  <DatePickerNav previousLabel={v.previousLabel} nextLabel={v.nextLabel} />
                  <DatePickerWeekdays />
                  <DatePickerGrid />
                </DatePickerBody>
                <DatePickerActions>
                  <DatePickerClose asChild>
                    <Button>
                      <ButtonLabel>Cancel</ButtonLabel>
                    </Button>
                  </DatePickerClose>
                  <DatePickerConfirm asChild>
                    <Button>
                      <ButtonLabel>OK</ButtonLabel>
                    </Button>
                  </DatePickerConfirm>
                </DatePickerActions>
              </DatePickerView>
            </DatePicker>

            <Text variant="body" size="medium" style={styles.dateDisplay}>
              Selected: {formatDate(date)}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
  },
  preview: {
    alignItems: 'center',
    gap: 16,
  },
  dateDisplay: {
    color: theme.scheme.onSurface,
  },
}));
