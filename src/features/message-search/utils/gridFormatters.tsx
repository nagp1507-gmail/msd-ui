import type { ValueFormatterParams } from 'ag-grid-community';
import type { SwiftMessage } from '../types';

export function formatAmountCell(params: ValueFormatterParams<SwiftMessage, number>): string {
  if (params.value === null || params.value === undefined) return '';
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(
    params.value,
  );
}

const STATUS_STYLE_MAP: Record<string, { bg: string; color: string }> = {
  RECEIVED: { bg: '#E8F1FB', color: '#1565C0' },
  VALIDATED: { bg: '#E8F1FB', color: '#1565C0' },
  PENDING_APPROVAL: { bg: '#FCF3E3', color: '#B7791F' },
  APPROVED: { bg: '#E6F4EC', color: '#1B8A5A' },
  SENT: { bg: '#E6F4EC', color: '#1B8A5A' },
  ACKNOWLEDGED: { bg: '#E6F4EC', color: '#1B8A5A' },
  REJECTED: { bg: '#FBEAE9', color: '#C0362C' },
  FAILED: { bg: '#FBEAE9', color: '#C0362C' },
  UNDER_INVESTIGATION: { bg: '#FCF3E3', color: '#B7791F' },
};

export function statusCellRenderer(params: { value?: string }): HTMLElement {
  const wrapper = document.createElement('span');
  const value = params.value ?? '';
  const style = STATUS_STYLE_MAP[value] ?? { bg: '#EEF1F4', color: '#5B6472' };
  wrapper.textContent = value.replaceAll('_', ' ');
  wrapper.style.background = style.bg;
  wrapper.style.color = style.color;
  wrapper.style.padding = '2px 10px';
  wrapper.style.borderRadius = '4px';
  wrapper.style.fontSize = '12px';
  wrapper.style.fontWeight = '600';
  wrapper.style.display = 'inline-block';
  return wrapper;
}

export function directionCellRenderer(params: { value?: string }): HTMLElement {
  const wrapper = document.createElement('span');
  const value = params.value ?? '';
  const isInbound = value === 'INBOUND';
  wrapper.textContent = isInbound ? '\u2193 Inbound' : '\u2191 Outbound';
  wrapper.style.color = isInbound ? '#1B8A5A' : '#1565C0';
  wrapper.style.fontWeight = '600';
  wrapper.style.fontSize = '12px';
  return wrapper;
}
