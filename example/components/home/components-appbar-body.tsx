import type { ReactNode } from 'react';
import { AppbarActions, AppbarContent, AppbarLeading, AppbarRow } from 'react-native-material-design-3/ui/app-bar';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';

type ComponentsAppbarBodyProps = {
  /** The menu trigger of the drawer layout. The rail layout has none. */
  leading?: ReactNode;
  /** The navigator's title component, which knows only the screen label. */
  title: ReactNode;
  subtitle: ReactNode;
  onOpenSettings: () => void;
};

/** The rows of the Components app bar, shared by the drawer and the rail layout: search and settings, then the title. */
export function ComponentsAppbarBody({ leading, title, subtitle, onOpenSettings }: ComponentsAppbarBodyProps) {
  return (
    <>
      <AppbarRow>
        {leading ? <AppbarLeading>{leading}</AppbarLeading> : null}
        <AppbarActions>
          <IconButton accessibilityLabel="Search">
            <Icon name="search" />
          </IconButton>
          <IconButton accessibilityLabel="Settings" onPress={onOpenSettings}>
            <Icon name="settings" />
          </IconButton>
        </AppbarActions>
      </AppbarRow>
      <AppbarContent>
        {title}
        {subtitle}
      </AppbarContent>
    </>
  );
}
