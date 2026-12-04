import { Button } from 'react-native-material-design-3/ui/button';
import { DatePicker, DatePickerTrigger } from 'react-native-material-design-3/ui/date-picker';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { Text } from 'react-native-material-design-3/ui/text';
import { TimePicker, TimePickerTrigger } from 'react-native-material-design-3/ui/time-picker';

// ---------------------------------------------------------------------------
// Previews for the Date & time pickers section of the home
// ---------------------------------------------------------------------------

/** Closed: the open picker is a window-anchored overlay, which a card cannot hold, so the card shows its trigger. */

export function DatePickerPreview() {
  return (
    <DatePicker>
      <DatePickerTrigger asChild>
        <Button variant="tonal">
          <Icon name="calendar_today" />
          <Text>Pick a date</Text>
        </Button>
      </DatePickerTrigger>
    </DatePicker>
  );
}

export function TimePickerPreview() {
  return (
    <TimePicker>
      <TimePickerTrigger asChild>
        <Button variant="tonal">
          <Icon name="schedule" />
          <Text>Pick a time</Text>
        </Button>
      </TimePickerTrigger>
    </TimePicker>
  );
}
