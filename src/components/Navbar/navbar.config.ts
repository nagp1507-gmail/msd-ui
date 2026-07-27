import { APP_LABELS } from '@constants/labels';

export interface NavbarActionConfig {
  key: string;
  label: string;
  icon: 'notifications' | 'account' | 'logout';
  showBadge?: boolean;
}

/**
 * Declarative navbar content. Adding a new right-aligned action (e.g. a
 * settings icon) means adding an entry here, not editing Navbar.tsx.
 */
export const NAVBAR_CONFIG = {
  logoText: 'GTB',
  appName: APP_LABELS.appName,
  instituteName: APP_LABELS.instituteName,
  actions: [
    { key: 'notifications', label: APP_LABELS.navbar.notifications, icon: 'notifications', showBadge: true },
  ] as NavbarActionConfig[],
};
