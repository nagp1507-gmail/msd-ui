import { useMemo, useRef, useState } from 'react';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';
import { AgGridReact } from 'ag-grid-react';
import type { AgGridReact as AgGridReactType } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import { Loader } from '@components/Common/Loader';
import { EmptyState } from '@components/Common/EmptyState';
import { APP_LABELS } from '@constants/labels';
import { MESSAGE_GRID_COLUMNS, DEFAULT_COL_DEF } from '../../constants/gridColumns.config';
import type { SwiftMessage } from '../../types';

export interface ResultsGridProps {
  rows: SwiftMessage[];
  isLoading: boolean;
  hasSearched: boolean;
}

/**
 * Results grid. Stays hidden (renders nothing) until the user has run a
 * search at least once, matching enterprise banking search screens where
 * the grid never appears on initial page load.
 */
export function ResultsGrid({ rows, isLoading, hasSearched }: ResultsGridProps) {
  const gridRef = useRef<AgGridReactType<SwiftMessage>>(null);
  const [quickFilter, setQuickFilter] = useState('');

  const columnDefs = useMemo(() => MESSAGE_GRID_COLUMNS, []);

  if (!hasSearched) {
    return (
      <Paper sx={{ p: 3, borderRadius: 2 }}>
        <EmptyState
          title={APP_LABELS.emptyState.initialTitle}
          subtitle={APP_LABELS.emptyState.initialSubtitle}
        />
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3, borderRadius: 2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2} flexWrap="wrap" gap={1.5}>
        <Box>
          <Typography variant="h3">{APP_LABELS.resultsGrid.title}</Typography>
          {!isLoading && (
            <Typography variant="body2" color="text.secondary">
              {rows.length} {APP_LABELS.resultsGrid.rowCountSuffix}
            </Typography>
          )}
        </Box>
        <TextField
          size="small"
          placeholder={APP_LABELS.resultsGrid.quickFilterPlaceholder}
          value={quickFilter}
          onChange={(e) => setQuickFilter(e.target.value)}
          sx={{ minWidth: 260 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
      </Stack>

      {isLoading ? (
        <Loader label="Searching messages..." />
      ) : rows.length === 0 ? (
        <EmptyState
          title={APP_LABELS.emptyState.noResultsTitle}
          subtitle={APP_LABELS.emptyState.noResultsSubtitle}
        />
      ) : (
        <Box className="ag-theme-quartz" sx={{ height: 600, width: '100%' }}>
          <AgGridReact<SwiftMessage>
            ref={gridRef}
            rowData={rows}
            columnDefs={columnDefs}
            defaultColDef={DEFAULT_COL_DEF}
            pagination
            paginationPageSize={25}
            paginationPageSizeSelector={[25, 50, 100]}
            rowSelection="multiple"
            animateRows
            quickFilterText={quickFilter}
            overlayNoRowsTemplate="<span>No messages match your search.</span>"
          />
        </Box>
      )}
    </Paper>
  );
}
