import type { SelectOption } from '../types';

export const MOCK_CURRENCIES: SelectOption[] = [
  { label: 'USD - US Dollar', value: 'USD' },
  { label: 'EUR - Euro', value: 'EUR' },
  { label: 'GBP - British Pound', value: 'GBP' },
  { label: 'JPY - Japanese Yen', value: 'JPY' },
  { label: 'CHF - Swiss Franc', value: 'CHF' },
  { label: 'AUD - Australian Dollar', value: 'AUD' },
  { label: 'SGD - Singapore Dollar', value: 'SGD' },
  { label: 'INR - Indian Rupee', value: 'INR' },
  { label: 'CNY - Chinese Yuan', value: 'CNY' },
  { label: 'AED - UAE Dirham', value: 'AED' },
];

export const MOCK_APPLICATIONS: SelectOption[] = [
  { label: 'Alliance Access', value: 'ALLIANCE_ACCESS' },
  { label: 'Alliance Messaging Hub', value: 'AMH' },
  { label: 'Alliance Cloud', value: 'ALLIANCE_CLOUD' },
  { label: 'Payment Hub', value: 'PAYMENT_HUB' },
  { label: 'Securities Platform', value: 'SEC_PLATFORM' },
  { label: 'Treasury System', value: 'TREASURY' },
  { label: 'Trade Finance Hub', value: 'TRADE_FINANCE' },
];

export const MOCK_DIRECTIONS: SelectOption[] = [
  { label: 'Inbound', value: 'INBOUND' },
  { label: 'Outbound', value: 'OUTBOUND' },
];

export const MOCK_STATUSES: SelectOption[] = [
  { label: 'Received', value: 'RECEIVED' },
  { label: 'Validated', value: 'VALIDATED' },
  { label: 'Pending Approval', value: 'PENDING_APPROVAL' },
  { label: 'Approved', value: 'APPROVED' },
  { label: 'Sent', value: 'SENT' },
  { label: 'Acknowledged', value: 'ACKNOWLEDGED' },
  { label: 'Rejected', value: 'REJECTED' },
  { label: 'Failed', value: 'FAILED' },
  { label: 'Under Investigation', value: 'UNDER_INVESTIGATION' },
];

export const MOCK_INDICATORS: SelectOption[] = [
  { label: '22A - New Order', value: 'NEWO' },
  { label: '22A - Cancellation', value: 'CANC' },
  { label: '22A - Amendment', value: 'AMND' },
  { label: '22A - Confirmation', value: 'CONF' },
];

export const MOCK_PARTIES: SelectOption[] = [
  { label: 'Custodian', value: 'CUSTODIAN' },
  { label: 'Broker', value: 'BROKER' },
  { label: 'Investment Manager', value: 'INVESTMENT_MANAGER' },
  { label: 'Fund Accountant', value: 'FUND_ACCOUNTANT' },
  { label: 'Counterparty', value: 'COUNTERPARTY' },
];

export const MOCK_ORDER_STATUSES: SelectOption[] = [
  { label: 'New', value: 'NEW' },
  { label: 'Partially Filled', value: 'PARTIALLY_FILLED' },
  { label: 'Filled', value: 'FILLED' },
  { label: 'Cancelled', value: 'CANCELLED' },
  { label: 'Rejected', value: 'REJECTED' },
  { label: 'Expired', value: 'EXPIRED' },
];
