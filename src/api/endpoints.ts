/**
 * REST endpoint paths. When the backend is ready, only this file
 * (and the corresponding service implementation) needs to change -
 * no UI or component code references raw URL strings.
 */
export const API_ENDPOINTS = {
  messages: {
    search: '/messages/search',
  },
  lookups: {
    currencies: '/lookups/currencies',
    applications: '/lookups/applications',
    directions: '/lookups/directions',
    statuses: '/lookups/statuses',
    indicators: '/lookups/indicators',
    parties: '/lookups/parties',
    orderStatuses: '/lookups/order-statuses',
  },
} as const;
