import { createContext, useContext } from 'react';

export const SettingsContext = createContext<(() => void) | null>(null);

/** Opens the settings panel, which `SettingsHost` mounts once for every destination. */
export function useOpenSettings(): () => void {
  const open = useContext(SettingsContext);
  if (!open) throw new Error('useOpenSettings must be used within SettingsHost');
  return open;
}
