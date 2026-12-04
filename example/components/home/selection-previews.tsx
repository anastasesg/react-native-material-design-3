import { View } from 'react-native';
import { Checkbox, CheckboxToggle } from 'react-native-material-design-3/ui/checkbox';
import { Chip } from 'react-native-material-design-3/ui/chips';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { RadioButton, RadioButtonToggle } from 'react-native-material-design-3/ui/radio-button';
import { RangeSlider, Slider } from 'react-native-material-design-3/ui/slider';
import { Switch, SwitchToggle } from 'react-native-material-design-3/ui/switch';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

// Previews of the Selection components for the All other components section of the home.
// Each is the component the way a consumer writes it, inside a `PreviewFrame` that makes it non-interactive.

export function CheckboxPreview() {
  return (
    <View style={styles.column}>
      <Checkbox defaultValue="selected">
        <CheckboxToggle />
        <Text>Remember me</Text>
      </Checkbox>
      <Checkbox defaultValue="unselected">
        <CheckboxToggle />
        <Text>Send updates</Text>
      </Checkbox>
    </View>
  );
}

export function ChipsPreview() {
  return (
    <View style={styles.wrap}>
      <Chip type="filter" defaultSelected>
        <Icon selectedName="check" />
        <Text>Walking</Text>
      </Chip>
      <Chip type="filter">
        <Text>Cycling</Text>
      </Chip>
      <Chip type="assist">
        <Icon name="event" />
        <Text>Add to calendar</Text>
      </Chip>
    </View>
  );
}

export function RadioButtonPreview() {
  return (
    <View style={styles.column}>
      <RadioButton value="weekly" defaultSelected>
        <RadioButtonToggle />
        <Text>Weekly</Text>
      </RadioButton>
      <RadioButton value="monthly">
        <RadioButtonToggle />
        <Text>Monthly</Text>
      </RadioButton>
    </View>
  );
}

export function SliderPreview() {
  return (
    <View style={styles.stretchColumn}>
      <Slider defaultValue={0.5} />
      <RangeSlider defaultValue={[0.2, 0.8]} />
    </View>
  );
}

export function SwitchPreview() {
  return (
    <View style={styles.column}>
      <Switch defaultSelected>
        <SwitchToggle />
        <Text>Wi-Fi</Text>
      </Switch>
      <Switch>
        <SwitchToggle />
        <Text>Bluetooth</Text>
      </Switch>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  column: {
    gap: theme.spacing[100],
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: theme.spacing[100],
  },
  stretchColumn: {
    alignSelf: 'stretch',
    gap: theme.spacing[200],
    paddingHorizontal: theme.spacing[200],
  },
}));
