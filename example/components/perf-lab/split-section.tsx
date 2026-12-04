import { Button } from 'react-native-material-design/ui/button';
import { Icon } from 'react-native-material-design/ui/icon';
import { SplitButton, SplitButtonTrailing } from 'react-native-material-design/ui/split-button';
import { Text } from 'react-native-material-design/ui/text';

import { noop } from '@/utilities/noop';

export function SplitSection() {
  return (
    <SplitButton>
      <Button onPress={noop}>
        <Icon name="add" />
        <Text>Create</Text>
      </Button>
      <SplitButtonTrailing accessibilityLabel="More create options" />
    </SplitButton>
  );
}
