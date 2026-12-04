import { type ReactNode, useCallback, useState } from 'react';

import { SettingsPanel } from '@/components/settings/settings-panel';
import { SettingsContext } from '@/hooks/use-open-settings';

type SettingsHostProps = {
  children: ReactNode;
};

/** Mounts the settings panel once, for every destination, and lets any screen open it through `useOpenSettings`. */
export function SettingsHost({ children }: SettingsHostProps) {
  const [open, setOpen] = useState(false);
  const openSettings = useCallback(() => setOpen(true), []);

  return (
    <SettingsContext.Provider value={openSettings}>
      {children}
      <SettingsPanel open={open} onOpenChange={setOpen} />
    </SettingsContext.Provider>
  );
}
