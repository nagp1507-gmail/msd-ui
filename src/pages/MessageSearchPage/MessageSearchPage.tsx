import { useState } from 'react';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import { DynamicSearchForm } from '@features/message-search/components/SearchForm/DynamicSearchForm';
import { ResultsGrid } from '@features/message-search/components/ResultsGrid/ResultsGrid';
import { useMessageSearch } from '@features/message-search/hooks/useMessageSearch';
import type { SwiftMessage } from '@features/message-search/types';

/**
 * Page-level composition only. Form state, grid state, and API/mutation
 * state are each owned by their own layer (react-hook-form, AG Grid,
 * React Query respectively) - this component just wires them together.
 */
export function MessageSearchPage() {
  const [results, setResults] = useState<SwiftMessage[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const searchMutation = useMessageSearch();

  const handleSearch: React.ComponentProps<typeof DynamicSearchForm>['onSearch'] = (criteria) => {
    setHasSearched(true);
    searchMutation.mutate(criteria, {
      onSuccess: (result) => setResults(result.items),
    });
  };

  return (
    <Container maxWidth={false} sx={{ py: 3, px: { xs: 2, md: 4 } }}>
      <Stack spacing={3}>
        <DynamicSearchForm onSearch={handleSearch} isSearching={searchMutation.isPending} />
        <ResultsGrid rows={results} isLoading={searchMutation.isPending} hasSearched={hasSearched} />
      </Stack>
    </Container>
  );
}
