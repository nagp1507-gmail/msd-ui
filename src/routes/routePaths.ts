/**
 * Single source of truth for application routes.
 * Never hardcode a path string anywhere else; import from here.
 */
export const ROUTE_PATHS = {
  home: '/',
  messageSearch: '/message-search',
} as const;

export type RoutePath = (typeof ROUTE_PATHS)[keyof typeof ROUTE_PATHS];
