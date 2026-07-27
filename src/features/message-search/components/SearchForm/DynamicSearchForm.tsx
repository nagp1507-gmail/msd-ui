import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid2';
import Collapse from '@mui/material/Collapse';
import Stack from '@mui/material/Stack';
import SearchIcon from '@mui/icons-material/Search';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { Button } from '@components/Common/Button';
import { colorTokens } from '@theme/theme';
import { APP_LABELS } from '@constants/labels';
import { SEARCH_FIELDS } from '../../constants/searchFields.config';
import { buildValidationSchema } from '../../utils/buildValidationSchema';
import { mapFormValuesToCriteria } from '../../utils/mapFormValuesToCriteria';
import { FieldRenderer } from './FieldRenderer';
import type { MessageSearchCriteria, SearchFormValues } from '../../types';

export interface DynamicSearchFormProps {
  onSearch: (criteria: MessageSearchCriteria) => void;
  isSearching?: boolean;
}

const validationSchema = buildValidationSchema(SEARCH_FIELDS);

/**
 * Fully generic search form. Rendering, per-field validation, and layout
 * all come from SEARCH_FIELDS (constants/searchFields.config.ts) -
 * this component never references a field by name. Adding a new field
 * to that config array is the only change needed to add it to the form.
 */
export function DynamicSearchForm({ onSearch, isSearching = false }: DynamicSearchFormProps) {
  const [expanded, setExpanded] = useState(true);

  const defaultValues = useMemo(() => {
    const values: SearchFormValues = {};
    SEARCH_FIELDS.forEach((field) => {
      if (field.type.endsWith('range')) {
        values[`${field.name}From`] = '';
        values[`${field.name}To`] = '';
      } else if (field.type === 'multiselect') {
        values[field.name] = [];
      } else {
        values[field.name] = field.defaultValue ?? '';
      }
    });
    return values;
  }, []);

  const { control, handleSubmit, reset } = useForm<SearchFormValues>({
    resolver: zodResolver(validationSchema),
    defaultValues,
    mode: 'onBlur',
  });

  const onSubmit = handleSubmit((values) => {
    onSearch(mapFormValuesToCriteria(values));
  });

  const onReset = () => {
    reset(defaultValues);
  };

  return (
    <Paper sx={{ p: 3, borderRadius: 2, backgroundColor: colorTokens.surface.formTint }} elevation={0}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="flex-start"
        mb={expanded ? 2.5 : 0}
      >
        <Box>
          <Typography variant="h3">{APP_LABELS.searchForm.title}</Typography>
          <Typography variant="body2" color="text.secondary">
            {APP_LABELS.searchForm.subtitle}
          </Typography>
        </Box>
        <Button
          appearance="text"
          size="small"
          onClick={() => setExpanded((prev) => !prev)}
          endIcon={expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        >
          {expanded ? APP_LABELS.searchForm.collapseButton : APP_LABELS.searchForm.expandButton}
        </Button>
      </Stack>

      <Collapse in={expanded}>
        <Box component="form" onSubmit={onSubmit} noValidate>
          <Grid container rowSpacing={2} columnSpacing={6}>
            {SEARCH_FIELDS.map((field) => (
              <FieldRenderer key={field.name} field={field} control={control} />
            ))}
          </Grid>

          <Stack direction="row" spacing={1.5} justifyContent="flex-end" mt={3}>
            <Button
              appearance="secondary"
              type="button"
              onClick={onReset}
              startIcon={<RestartAltIcon />}
              disabled={isSearching}
            >
              {APP_LABELS.searchForm.resetButton}
            </Button>
            <Button
              appearance="primary"
              type="submit"
              startIcon={<SearchIcon />}
              loading={isSearching}
            >
              {APP_LABELS.searchForm.searchButton}
            </Button>
          </Stack>
        </Box>
      </Collapse>
    </Paper>
  );
}