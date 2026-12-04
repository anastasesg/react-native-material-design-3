import 'expo-router/entry';

import { type Breakpoints, configure, type Themes } from 'react-native-material-design-3';

configure({ sourceColor: '#ad355f' });

declare module 'react-native-unistyles' {
  export interface UnistylesThemes extends Themes {}
  export interface UnistylesBreakpoints extends Breakpoints {}
}
