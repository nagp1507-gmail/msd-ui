import Grid from '@mui/material/Grid2';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import type { Control, FieldValues } from 'react-hook-form';
import { Input } from '@components/Common/Input';
import { Select } from '@components/Common/Select';
import { DatePicker } from '@components/Common/DatePicker';
import { RangeInput } from '@components/Common/RangeInput';
import { LabeledField } from '@components/Common/LabeledField';
import { useDropdownOptions } from '../../hooks/useDropdownOptions';
import type { SearchFieldConfig } from '../../types';

export interface FieldRendererProps<TFieldValues extends FieldValues> {
  field: SearchFieldConfig;
  control: Control<TFieldValues>;
}

const RANGE_TYPES = new Set(['daterange', 'datetimerange', 'numberrange', 'amountrange']);

/**
 * The single dispatcher between field configuration and actual rendered
 * controls. This is the ONLY place that switches on `field.type` - every
 * other part of the search feature stays declarative. Adding a new field
 * type means adding one case here; adding a new field never touches this file.
 *
 * Every field is wrapped in LabeledField so the label sits to the left of
 * the control (matching the enterprise reference layout), with helper
 * copy surfaced as a "?" tooltip instead of text underneath. Range fields
 * get a "<Label> from" caption since the control itself already renders
 * the "to" divider between the two boxes.
 */
export function FieldRenderer<TFieldValues extends FieldValues>({
  field,
  control,
}: FieldRendererProps<TFieldValues>) {
  const { data: options = [], isLoading } = useDropdownOptions(field.optionsLookupKey);
  const resolvedOptions = field.options ?? options;
  const isRange = RANGE_TYPES.has(field.type);
  const displayLabel = isRange ? `${field.label} from` : field.label;

  const content = (() => {
    switch (field.type) {
      case 'text':
      case 'textarea':
        return (
          <Input
            name={field.name as never}
            control={control}
            placeholder={field.placeholder}
            multiline={field.type === 'textarea'}
            minRows={field.type === 'textarea' ? 3 : undefined}
            disabled={field.disabled}
          />
        );

      case 'number':
        return (
          <Input
            name={field.name as never}
            control={control}
            type="number"
            disabled={field.disabled}
          />
        );

      case 'select':
      case 'radio':
        return (
          <Select
            name={field.name as never}
            control={control}
            options={resolvedOptions}
            loading={isLoading}
            disabled={field.disabled}
          />
        );

      case 'multiselect':
      case 'autocomplete':
        return (
          <Select
            name={field.name as never}
            control={control}
            options={resolvedOptions}
            multiple
            loading={isLoading}
            disabled={field.disabled}
          />
        );

      case 'date':
        return <DatePicker name={field.name as never} control={control} disabled={field.disabled} />;

      case 'daterange':
        return <RangeInput baseName={field.name} control={control} kind="date" />;

      case 'datetimerange':
        return <RangeInput baseName={field.name} control={control} kind="datetime" />;

      case 'numberrange':
        return <RangeInput baseName={field.name} control={control} kind="number" />;

      case 'amountrange':
        return <RangeInput baseName={field.name} control={control} kind="amount" />;

      case 'checkbox':
        return <FormControlLabel control={<Checkbox disabled={field.disabled} />} label="" />;

      default:
        return null;
    }
  })();

  return (
    <Grid size={{ xs: field.grid.xs ?? 12, sm: field.grid.sm, md: field.grid.md, lg: field.grid.lg }}>
      <LabeledField label={displayLabel} helpText={field.helperText}>
        {content}
      </LabeledField>
    </Grid>
  );
}
