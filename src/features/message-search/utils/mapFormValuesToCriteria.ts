import type { MessageSearchCriteria, SearchFormValues } from '../types';

/**
 * Strips empty values and converts loose form values into the typed
 * criteria object expected by the search service. Isolating this mapping
 * keeps the form generic (config-driven) while the service layer still
 * gets a well-typed contract.
 */
export function mapFormValuesToCriteria(values: SearchFormValues): MessageSearchCriteria {
  const criteria: Record<string, unknown> = {};

  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    if (Array.isArray(value) && value.length === 0) return;
    criteria[key] = value;
  });

  return criteria as MessageSearchCriteria;
}
