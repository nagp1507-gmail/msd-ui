import { apiClient } from '@api/apiClient';
import { API_ENDPOINTS } from '@api/endpoints';
import type { LookupKey, SelectOption } from '../types';
import {
  MOCK_APPLICATIONS,
  MOCK_CURRENCIES,
  MOCK_DIRECTIONS,
  MOCK_INDICATORS,
  MOCK_ORDER_STATUSES,
  MOCK_PARTIES,
  MOCK_STATUSES,
} from '../mock/lookupData.mock';

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';
const MOCK_LATENCY_MS = 200;

function delay<T>(value: T, ms = MOCK_LATENCY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

const MOCK_LOOKUP_MAP: Record<LookupKey, SelectOption[]> = {
  currencies: MOCK_CURRENCIES,
  applications: MOCK_APPLICATIONS,
  directions: MOCK_DIRECTIONS,
  statuses: MOCK_STATUSES,
  indicators: MOCK_INDICATORS,
  parties: MOCK_PARTIES,
  orderStatuses: MOCK_ORDER_STATUSES,
};

const LOOKUP_ENDPOINT_MAP: Record<LookupKey, string> = {
  currencies: API_ENDPOINTS.lookups.currencies,
  applications: API_ENDPOINTS.lookups.applications,
  directions: API_ENDPOINTS.lookups.directions,
  statuses: API_ENDPOINTS.lookups.statuses,
  indicators: API_ENDPOINTS.lookups.indicators,
  parties: API_ENDPOINTS.lookups.parties,
  orderStatuses: API_ENDPOINTS.lookups.orderStatuses,
};

/**
 * Generic lookup fetcher. Every dropdown in the app - current and future -
 * goes through this single function keyed by LookupKey. Backend cut-over
 * is a one-line change: flip VITE_USE_MOCK_DATA, no component changes.
 */
export const lookupService = {
  async getOptions(key: LookupKey): Promise<SelectOption[]> {
    if (USE_MOCK_DATA) {
      return delay(MOCK_LOOKUP_MAP[key]);
    }
    return apiClient.get<SelectOption[]>(LOOKUP_ENDPOINT_MAP[key]);
  },
};
