import MenuItem from '@mui/material/MenuItem';
import TextField, { type TextFieldProps } from '@mui/material/TextField';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import CircularProgress from '@mui/material/CircularProgress';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import type { SelectOption } from '@features/message-search/types';

export interface SelectFieldProps<TFieldValues extends FieldValues>
  extends Omit<TextFieldProps, 'name' | 'select'> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  options: SelectOption[];
  multiple?: boolean;
  loading?: boolean;
}

/**
 * Reusable single/multi select. Options are always passed in - this
 * component has no knowledge of where they came from (static config
 * array or a lookup query), which keeps it fully generic.
 */
export function Select<TFieldValues extends FieldValues>({
  name,
  control,
  options,
  multiple = false,
  loading = false,
  ...rest
}: SelectFieldProps<TFieldValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          {...rest}
          select
          fullWidth
          value={multiple ? (field.value ?? []) : (field.value ?? '')}
          onChange={field.onChange}
          onBlur={field.onBlur}
          error={Boolean(fieldState.error)}
          helperText={fieldState.error?.message ?? rest.helperText}
          SelectProps={{
            multiple,
            renderValue: multiple
              ? (selected) =>
                  (selected as string[])
                    .map((value) => options.find((opt) => opt.value === value)?.label ?? value)
                    .join(', ')
              : undefined,
          }}
        >
          {loading && (
            <MenuItem disabled value="">
              <CircularProgress size={16} sx={{ mr: 1 }} /> Loading...
            </MenuItem>
          )}
          {!loading &&
            options.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {multiple && (
                  <Checkbox
                    checked={((field.value as string[]) ?? []).includes(option.value)}
                    size="small"
                  />
                )}
                <ListItemText primary={option.label} />
              </MenuItem>
            ))}
        </TextField>
      )}
    />
  );
}
