/**
 * Shape of a single SWIFT / MX message row, as returned by search.
 * Kept flat and serializable so it can bind directly to AG Grid
 * and to the mock layer today, and the real API tomorrow, unchanged.
 */
export interface SwiftMessage {
  id: string;
  uetr: string;
  messageType: string;
  mpsId: string;
  amount: number;
  currency: string;
  messageReference: string;
  relatedReference: string;
  sourceApplication: string;
  targetApplication: string;
  direction: 'INBOUND' | 'OUTBOUND';
  senderBic: string;
  receiverBic: string;
  partner: string;
  orderingBank: string;
  beneficiaryBank: string;
  creationDate: string;
  valueDate: string;
  preparationDateTime: string;
  indicator: string;
  quantityOfFinancialInstrument: number | null;
  price: number | null;
  party: string;
  isin: string;
  orderStatus: string;
  accountId: string;
  expectedTradingDate: string;
  currentStatus: string;
}

/**
 * Raw form values as they exist inside react-hook-form.
 * Range fields are represented as `${name}From` / `${name}To` keys.
 * Using a loose record here keeps the form generic; the mapper in
 * utils/mapFormValuesToCriteria.ts turns this into typed search criteria.
 */
export type SearchFormValues = Record<string, unknown>;

export interface MessageSearchCriteria {
  uetr?: string;
  messageType?: string;
  amountFrom?: number;
  amountTo?: number;
  currency?: string[];
  messageReference?: string;
  relatedReference?: string;
  sourceApplication?: string[];
  targetApplication?: string[];
  direction?: string;
  senderBic?: string;
  receiverBic?: string;
  partner?: string;
  orderingBank?: string;
  beneficiaryBank?: string;
  creationDateFrom?: string;
  creationDateTo?: string;
  valueDateFrom?: string;
  valueDateTo?: string;
  preparationDateTimeFrom?: string;
  preparationDateTimeTo?: string;
  indicator?: string;
  quantityOfFinancialInstrumentFrom?: number;
  quantityOfFinancialInstrumentTo?: number;
  priceFrom?: number;
  priceTo?: number;
  party?: string;
  isin?: string;
  orderStatus?: string;
  accountId?: string;
  expectedTradingDateFrom?: string;
  expectedTradingDateTo?: string;
  mpsId?: string;
  currentStatus?: string[];
}

export interface MessageSearchResult {
  items: SwiftMessage[];
  totalCount: number;
}
