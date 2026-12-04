import { Rail } from 'react-native-material-design-3/navigation/expo/rail';
import { Tabs } from 'react-native-material-design-3/navigation/expo/tabs';
import type { MaterialSymbol } from 'react-native-material-design-3/ui/icon';
import { Display, Hide, mq } from 'react-native-unistyles';

type Root = { name: string; label: string; icon: MaterialSymbol };

/** The top-level destinations, one folder each. The group holds nothing else, because both navigators list every route of it. */
const ROOTS = [
  { name: 'components', label: 'Components', icon: 'widgets' },
  { name: 'showcase', label: 'Showcase', icon: 'dashboard' },
  { name: 'styles', label: 'Styles', icon: 'palette' },
] as const satisfies readonly Root[];

/**
 * The destinations are the screens of one navigator: a navigation bar below `medium` and a collapsed rail from it. No
 * library navigator switches the two by width, so `Display` and `Hide` mount one and unmount the other. A destination
 * keeps its state while the width class stays the same, and crossing `medium` remounts them (gap G2).
 */
export default function MainLayout() {
  return (
    <>
      <Display mq={mq.only.width('medium')}>
        <Rail>
          {ROOTS.map((root) => (
            <Rail.Screen key={root.name} name={root.name} options={{ railLabel: root.label, railIcon: root.icon }} />
          ))}
        </Rail>
      </Display>
      <Hide mq={mq.only.width('medium')}>
        <Tabs>
          {ROOTS.map((root) => (
            <Tabs.Screen key={root.name} name={root.name} options={{ tabLabel: root.label, tabIcon: root.icon }} />
          ))}
        </Tabs>
      </Hide>
    </>
  );
}
