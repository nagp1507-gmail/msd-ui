/**
 * Centralized text labels. Keeping copy here (instead of inline in
 * components) makes localization and future wording changes a one-file edit.
 */
export const APP_LABELS = {
  appName: import.meta.env.VITE_APP_NAME ?? 'SWIFT Message Search',
  instituteName: import.meta.env.VITE_INSTITUTE_NAME ?? 'Global Trust Bank',
  navbar: {
    notifications: 'Notifications',
    profile: 'Profile',
    logout: 'Sign out',
  },
  searchForm: {
    title: 'Message Search',
    subtitle: 'Search and investigate SWIFT / MX messages across all channels',
    searchButton: 'Search',
    resetButton: 'Reset',
    collapseButton: 'Collapse filters',
    expandButton: 'Expand filters',
  },
  resultsGrid: {
    title: 'Search Results',
    quickFilterPlaceholder: 'Quick search within results...',
    rowCountSuffix: 'messages found',
  },
  emptyState: {
    noResultsTitle: 'No messages found',
    noResultsSubtitle: 'Try adjusting your search criteria and search again.',
    initialTitle: 'Start your investigation',
    initialSubtitle: 'Enter your search criteria above and click Search to view results.',
  },
} as const;
