import { apiClient } from '@api/apiClient';
import { API_ENDPOINTS } from '@api/endpoints';
import { MOCK_MESSAGES } from '../mock/messages.mock';
import type { MessageSearchCriteria, MessageSearchResult, SwiftMessage } from '../types';

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';
const MOCK_LATENCY_MS = 450;

function delay<T>(value: T, ms = MOCK_LATENCY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function matchesWildcard(value: string, pattern: string): boolean {
  const escaped = pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
  return new RegExp(`^${escaped}$`, 'i').test(value);
}

function applyMockFilters(criteria: MessageSearchCriteria): SwiftMessage[] {
  return MOCK_MESSAGES.filter((message) => {
    if (criteria.uetr && message.uetr.toLowerCase() !== criteria.uetr.toLowerCase()) return false;
    if (criteria.messageType && !matchesWildcard(message.messageType, criteria.messageType)) return false;
    if (criteria.mpsId && message.mpsId.toLowerCase() !== criteria.mpsId.toLowerCase()) return false;
    if (criteria.amountFrom !== undefined && message.amount < criteria.amountFrom) return false;
    if (criteria.amountTo !== undefined && message.amount > criteria.amountTo) return false;
    if (criteria.currency?.length && !criteria.currency.includes(message.currency)) return false;
    if (
      criteria.messageReference &&
      !matchesWildcard(message.messageReference, criteria.messageReference)
    )
      return false;
    if (
      criteria.relatedReference &&
      !matchesWildcard(message.relatedReference, criteria.relatedReference)
    )
      return false;
    if (
      criteria.sourceApplication?.length &&
      !criteria.sourceApplication.includes(message.sourceApplication)
    )
      return false;
    if (
      criteria.targetApplication?.length &&
      !criteria.targetApplication.includes(message.targetApplication)
    )
      return false;
    if (criteria.direction && message.direction !== criteria.direction) return false;
    if (criteria.senderBic && !matchesWildcard(message.senderBic, criteria.senderBic)) return false;
    if (criteria.receiverBic && !matchesWildcard(message.receiverBic, criteria.receiverBic)) return false;
    if (criteria.partner && !matchesWildcard(message.partner, criteria.partner)) return false;
    if (criteria.orderingBank && !matchesWildcard(message.orderingBank, criteria.orderingBank)) return false;
    if (
      criteria.beneficiaryBank &&
      !matchesWildcard(message.beneficiaryBank, criteria.beneficiaryBank)
    )
      return false;
    if (criteria.creationDateFrom && message.creationDate < criteria.creationDateFrom) return false;
    if (criteria.creationDateTo && message.creationDate > criteria.creationDateTo) return false;
    if (criteria.valueDateFrom && message.valueDate < criteria.valueDateFrom) return false;
    if (criteria.valueDateTo && message.valueDate > criteria.valueDateTo) return false;
    if (criteria.indicator && message.indicator !== criteria.indicator) return false;
    if (
      criteria.quantityOfFinancialInstrumentFrom !== undefined &&
      (message.quantityOfFinancialInstrument ?? -Infinity) < criteria.quantityOfFinancialInstrumentFrom
    )
      return false;
    if (
      criteria.quantityOfFinancialInstrumentTo !== undefined &&
      (message.quantityOfFinancialInstrument ?? Infinity) > criteria.quantityOfFinancialInstrumentTo
    )
      return false;
    if (criteria.priceFrom !== undefined && (message.price ?? -Infinity) < criteria.priceFrom) return false;
    if (criteria.priceTo !== undefined && (message.price ?? Infinity) > criteria.priceTo) return false;
    if (criteria.party && message.party !== criteria.party) return false;
    if (criteria.isin && !matchesWildcard(message.isin, criteria.isin)) return false;
    if (criteria.orderStatus && message.orderStatus !== criteria.orderStatus) return false;
    if (criteria.accountId && !matchesWildcard(message.accountId, criteria.accountId)) return false;
    if (
      criteria.expectedTradingDateFrom &&
      message.expectedTradingDate < criteria.expectedTradingDateFrom
    )
      return false;
    if (criteria.expectedTradingDateTo && message.expectedTradingDate > criteria.expectedTradingDateTo)
      return false;
    if (criteria.currentStatus?.length && !criteria.currentStatus.includes(message.currentStatus))
      return false;

    return true;
  });
}

/**
 * Search / reset for SWIFT & MX messages.
 *
 * Today: filters an in-memory mock dataset.
 * Tomorrow: replace the body of `searchMessages` with a single
 * `apiClient.post` call to API_ENDPOINTS.messages.search - the function
 * signature, return type, and every caller stay exactly the same.
 */
export const messageSearchService = {
  async searchMessages(criteria: MessageSearchCriteria): Promise<MessageSearchResult> {
    if (USE_MOCK_DATA) {
      const items = applyMockFilters(criteria);
      return delay({ items, totalCount: items.length });
    }

    return apiClient.post<MessageSearchResult, MessageSearchCriteria>(
      API_ENDPOINTS.messages.search,
      criteria,
    );
  },

  reset(): MessageSearchCriteria {
    return {};
  },
};
