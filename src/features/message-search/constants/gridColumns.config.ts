import type { ColDef } from 'ag-grid-community';
import type { SwiftMessage } from '../types';
import { formatAmountCell, statusCellRenderer, directionCellRenderer } from '../utils/gridFormatters';

/**
 * AG Grid column definitions. Purely declarative - the grid component
 * (ResultsGrid) just maps over this array. Adding/removing/reordering
 * columns never requires touching the grid component.
 */
export const MESSAGE_GRID_COLUMNS: ColDef<SwiftMessage>[] = [
  {
    field: 'uetr',
    headerName: 'UETR',
    minWidth: 220,
    pinned: 'left',
    checkboxSelection: true,
  },
  { field: 'messageType', headerName: 'Message Type', minWidth: 130 },
  { field: 'mpsId', headerName: 'MPS ID', minWidth: 130 },
  {
    field: 'amount',
    headerName: 'Amount',
    minWidth: 140,
    type: 'numericColumn',
    valueFormatter: formatAmountCell,
  },
  { field: 'currency', headerName: 'Ccy', minWidth: 90 },
  { field: 'messageReference', headerName: 'Message Ref', minWidth: 160 },
  { field: 'relatedReference', headerName: 'Related Ref', minWidth: 160 },
  { field: 'sourceApplication', headerName: 'Source App', minWidth: 130 },
  { field: 'targetApplication', headerName: 'Target App', minWidth: 130 },
  {
    field: 'direction',
    headerName: 'Direction',
    minWidth: 120,
    cellRenderer: directionCellRenderer,
  },
  { field: 'senderBic', headerName: 'Sender BIC', minWidth: 140 },
  { field: 'receiverBic', headerName: 'Receiver BIC', minWidth: 140 },
  { field: 'partner', headerName: 'Partner', minWidth: 140 },
  { field: 'orderingBank', headerName: 'Ordering Bank', minWidth: 160 },
  { field: 'beneficiaryBank', headerName: 'Beneficiary Bank', minWidth: 160 },
  { field: 'creationDate', headerName: 'Creation Date', minWidth: 150 },
  { field: 'valueDate', headerName: 'Value Date', minWidth: 130 },
  { field: 'preparationDateTime', headerName: 'Preparation Date/Time', minWidth: 190 },
  { field: 'indicator', headerName: 'Indicator', minWidth: 110 },
  {
    field: 'quantityOfFinancialInstrument',
    headerName: 'Qty of Instrument',
    minWidth: 150,
    type: 'numericColumn',
  },
  { field: 'price', headerName: 'Price', minWidth: 110, type: 'numericColumn' },
  { field: 'party', headerName: 'Party', minWidth: 120 },
  { field: 'isin', headerName: 'ISIN', minWidth: 130 },
  { field: 'orderStatus', headerName: 'Order Status', minWidth: 130 },
  { field: 'accountId', headerName: 'Account ID', minWidth: 140 },
  { field: 'expectedTradingDate', headerName: 'Expected Trading Date', minWidth: 180 },
  {
    field: 'currentStatus',
    headerName: 'Current Status',
    minWidth: 150,
    pinned: 'right',
    cellRenderer: statusCellRenderer,
  },
];

export const DEFAULT_COL_DEF: ColDef<SwiftMessage> = {
  sortable: true,
  filter: true,
  resizable: true,
  floatingFilter: false,
};
