import React from 'react';
import { View } from 'react-native';
import { Button, ButtonLabel } from 'react-native-material-design/ui/button';
import { Text } from 'react-native-material-design/ui/text';
import {
  TimePicker,
  TimePickerActions,
  TimePickerBody,
  TimePickerClose,
  TimePickerConfirm,
  TimePickerDial,
  TimePickerError,
  TimePickerFields,
  TimePickerHour,
  TimePickerMinute,
  TimePickerModeToggle,
  TimePickerPeriod,
  TimePickerPeriodItem,
  TimePickerSelectors,
  TimePickerSeparator,
  TimePickerTrigger,
  TimePickerView,
  type TimeValue,
} from 'react-native-material-design/ui/time-picker';
import { StyleSheet } from 'react-native-unistyles';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const schema = {
  open: { type: 'switch', label: 'Open', default: false },
  is24Hour: { type: 'switch', label: '24-hour', default: false },
  defaultMode: {
    type: 'select',
    label: 'Mode on open',
    options: ['dial', 'input'],
    default: 'dial',
  },
  orientation: {
    type: 'select',
    label: 'Orientation',
    options: ['auto', 'vertical', 'horizontal'],
    default: 'auto',
  },
  errorText: { type: 'text', label: 'Error text', default: 'Enter a valid time' },
  accessibilityLabel: { type: 'text', label: 'View accessibility label', default: 'Time picker' },
  scrimLabel: { type: 'text', label: 'Scrim label', default: 'Close time picker' },
  inputLabel: { type: 'text', label: 'Switch to input label', default: 'Switch to text input' },
  dialLabel: { type: 'text', label: 'Switch to dial label', default: 'Switch to clock dial' },
} as const satisfies ConfigSchema;

function formatTime({ hours, minutes }: TimeValue, is24Hour: boolean): string {
  const m = minutes.toString().padStart(2, '0');
  if (is24Hour) return `${hours.toString().padStart(2, '0')}:${m}`;
  return `${hours % 12 || 12}:${m} ${hours >= 12 ? 'PM' : 'AM'}`;
}

export default function TimePickerScreen() {
  const config = useConfig(schema);
  const [time, setTime] = React.useState<TimeValue>({ hours: 7, minutes: 30 });

  return (
    <View style={styles.screen}>
      <DemoPage
        title="Time Pickers"
        description="Allow people to enter a specific time value"
        schema={schema}
        config={config}
        renderPreview={(v) => (
          <View style={styles.preview}>
            <TimePicker
              open={v.open}
              onOpenChange={(next) => config.set('open', next)}
              value={time}
              onValueChange={setTime}
              is24Hour={v.is24Hour}
            >
              <TimePickerTrigger asChild>
                <Button>
                  <ButtonLabel>Pick a time</ButtonLabel>
                </Button>
              </TimePickerTrigger>
              <TimePickerView
                defaultMode={v.defaultMode}
                orientation={v.orientation}
                accessibilityLabel={v.accessibilityLabel}
                scrimLabel={v.scrimLabel}
              >
                <TimePickerBody>
                  <TimePickerSelectors>
                    <TimePickerFields>
                      <TimePickerHour />
                      <TimePickerSeparator />
                      <TimePickerMinute />
                    </TimePickerFields>
                    <TimePickerPeriod>
                      <TimePickerPeriodItem value="am">AM</TimePickerPeriodItem>
                      <TimePickerPeriodItem value="pm">PM</TimePickerPeriodItem>
                    </TimePickerPeriod>
                  </TimePickerSelectors>
                  <TimePickerDial />
                </TimePickerBody>
                <TimePickerError>{v.errorText}</TimePickerError>
                <TimePickerActions>
                  <TimePickerModeToggle inputLabel={v.inputLabel} dialLabel={v.dialLabel} />
                  <TimePickerClose asChild>
                    <Button>
                      <ButtonLabel>Cancel</ButtonLabel>
                    </Button>
                  </TimePickerClose>
                  <TimePickerConfirm asChild>
                    <Button>
                      <ButtonLabel>OK</ButtonLabel>
                    </Button>
                  </TimePickerConfirm>
                </TimePickerActions>
              </TimePickerView>
            </TimePicker>

            <Text variant="body" size="medium" style={styles.timeDisplay}>
              Selected: {formatTime(time, v.is24Hour)}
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
  timeDisplay: {
    color: theme.scheme.onSurface,
  },
}));
