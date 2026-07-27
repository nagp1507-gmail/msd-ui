import { useQuery } from '@tanstack/react-query';
import { lookupService } from '../services/lookupService';
import type { LookupKey } from '../types';

/**
 * Dropdown data is a query - it's read-only reference data that benefits
 * from caching across the app (multiple fields may share the same
 * lookup key, e.g. Source Application / Target Application both use
 * `applications`, and React Query dedupes those automatically).
 */
export function useDropdownOptions(key: LookupKey | undefined) {
  return useQuery({
    queryKey: ['lookup-options', key],
    queryFn: () => lookupService.getOptions(key as LookupKey),
    enabled: Boolean(key),
    staleTime: 5 * 60 * 1000,
  });
}
