import type { SwiftMessage } from '../types';

const MESSAGE_TYPES = ['pacs.008', 'pacs.009', 'pacs.004', 'camt.056', 'camt.029', 'setr.010', 'semt.002'];
const CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'CHF', 'SGD', 'INR'];
const APPLICATIONS = ['ALLIANCE_ACCESS', 'AMH', 'ALLIANCE_CLOUD', 'PAYMENT_HUB', 'SEC_PLATFORM', 'TREASURY'];
const BANKS = [
  'DEUTDEFF', 'CHASUS33', 'BARCGB22', 'HSBCHKHH', 'BNPAFRPP', 'CITIUS33', 'SBININBB', 'UBSWCHZH80A',
];
const STATUSES = [
  'RECEIVED', 'VALIDATED', 'PENDING_APPROVAL', 'APPROVED', 'SENT', 'ACKNOWLEDGED', 'REJECTED', 'FAILED',
];
const INDICATORS = ['NEWO', 'CANC', 'AMND', 'CONF'];
const PARTIES = ['CUSTODIAN', 'BROKER', 'INVESTMENT_MANAGER', 'FUND_ACCOUNTANT', 'COUNTERPARTY'];
const ORDER_STATUSES = ['NEW', 'PARTIALLY_FILLED', 'FILLED', 'CANCELLED', 'REJECTED', 'EXPIRED'];

function pick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length];
}

function pad(num: number, size: number): string {
  return num.toString().padStart(size, '0');
}

function seededDate(seed: number, baseOffsetDays: number): string {
  const base = new Date('2026-01-01T09:00:00Z');
  base.setDate(base.getDate() + ((seed * 7 + baseOffsetDays) % 180));
  return base.toISOString().slice(0, 19);
}

function generateUetr(seed: number): string {
  const hex = (n: number, len: number) => (n * 2654435761 >>> 0).toString(16).padStart(len, '0').slice(0, len);
  return `${hex(seed, 8)}-${hex(seed + 1, 4)}-${hex(seed + 2, 4)}-${hex(seed + 3, 4)}-${hex(seed + 4, 12)}`;
}

function generateMessage(seed: number): SwiftMessage {
  const messageType = pick(MESSAGE_TYPES, seed);
  const currency = pick(CURRENCIES, seed + 1);
  const sourceApplication = pick(APPLICATIONS, seed + 2);
  const targetApplication = pick(APPLICATIONS, seed + 3);
  const isCategory5 = messageType.startsWith('setr') || messageType.startsWith('semt');

  return {
    id: `MSG-${pad(seed, 8)}`,
    uetr: generateUetr(seed),
    messageType,
    mpsId: `MPS-${pad(seed, 6)}`,
    amount: Math.round((seed * 137.63) % 985000) + 1000,
    currency,
    messageReference: `MSGREF${pad(seed, 6)}`,
    relatedReference: `RELREF${pad(seed + 3, 6)}`,
    sourceApplication,
    targetApplication,
    direction: seed % 2 === 0 ? 'INBOUND' : 'OUTBOUND',
    senderBic: pick(BANKS, seed + 4),
    receiverBic: pick(BANKS, seed + 5),
    partner: pick(BANKS, seed + 6),
    orderingBank: pick(BANKS, seed + 7),
    beneficiaryBank: pick(BANKS, seed + 8),
    creationDate: seededDate(seed, 0),
    valueDate: seededDate(seed, 2),
    preparationDateTime: isCategory5 ? seededDate(seed, 1) : '',
    indicator: isCategory5 ? pick(INDICATORS, seed + 9) : '',
    quantityOfFinancialInstrument: isCategory5 ? Math.round((seed * 53) % 10000) + 100 : null,
    price: isCategory5 ? Math.round(((seed * 19.37) % 500) * 100) / 100 : null,
    party: isCategory5 ? pick(PARTIES, seed + 10) : '',
    isin: isCategory5 ? `US${pad(seed, 8)}${(seed % 10)}` : '',
    orderStatus: isCategory5 ? pick(ORDER_STATUSES, seed + 11) : '',
    accountId: `ACC${pad(seed, 9)}`,
    expectedTradingDate: isCategory5 ? seededDate(seed, 3) : '',
    currentStatus: pick(STATUSES, seed + 12),
  };
}

/**
 * Deterministic, realistic banking dataset. Deterministic (not random)
 * so grid behavior, pagination, and filtering are reproducible during
 * development and demos.
 */
export const MOCK_MESSAGES: SwiftMessage[] = Array.from({ length: 240 }, (_, i) => generateMessage(i + 1));
