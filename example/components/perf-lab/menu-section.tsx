import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import { Menu, MenuItem, MenuItemLabel, MenuTrigger, MenuView } from 'react-native-material-design-3/ui/menus';

import { MENU_LABELS } from '@/data/perf-lab-sections';

export function MenuSection() {
  return (
    <Menu>
      <MenuTrigger asChild>
        <IconButton accessibilityLabel="More options">
          <Icon name="more_vert" />
        </IconButton>
      </MenuTrigger>
      <MenuView>
        {MENU_LABELS.map((label) => (
          <MenuItem key={label}>
            <Icon name="label" />
            <MenuItemLabel>{label}</MenuItemLabel>
          </MenuItem>
        ))}
      </MenuView>
    </Menu>
  );
}
