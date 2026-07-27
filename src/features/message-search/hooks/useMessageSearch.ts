import { useMutation } from '@tanstack/react-query';
import { messageSearchService } from '../services/messageSearchService';
import type { MessageSearchCriteria } from '../types';

/**
 * Search is a mutation (not a query) because it is user-triggered and has
 * side-effect-like semantics (an investigation action), not a cacheable
 * GET-style resource. This mirrors how enterprise search screens behave:
 * nothing fetches until the user explicitly clicks Search.
 */
export function useMessageSearch() {
  return useMutation({
    mutationFn: (criteria: MessageSearchCriteria) => messageSearchService.searchMessages(criteria),
  });
}
