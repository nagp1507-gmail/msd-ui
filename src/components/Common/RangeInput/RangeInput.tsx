import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Typography from '@mui/material/Typography';
import { DatePicker as MuiDatePicker, DateTimePicker as MuiDateTimePicker } from '@mui/x-date-pickers';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';

export type RangeInputKind = 'number' | 'amount' | 'date' | 'datetime';

export interface RangeInputProps<TFieldValues extends FieldValues> {
  baseName: string;
  control: Control<TFieldValues>;
  kind: RangeInputKind;
  currencyAdornment?: string;
}

/**
 * Generic inline "From ... to ... To" range control, styled to match
 * enterprise search screens: a single bare box, the word "to", and a
 * second bare box - no separate labels on each side. Works for numbers,
 * amounts, dates, and date-times purely based on `kind`, which is what
 * lets any field become a range field via configuration only.
 */
export function RangeInput<TFieldValues extends FieldValues>({
  baseName,
  control,
  kind,
  currencyAdornment,
}: RangeInputProps<TFieldValues>) {
  const fromName = `${baseName}From` as Path<TFieldValues>;
  const toName = `${baseName}To` as Path<TFieldValues>;

  if (kind === 'date' || kind === 'datetime') {
    const PickerComponent = kind === 'datetime' ? MuiDateTimePicker : MuiDatePicker;

    return (
      <Stack direction="row" spacing={1} alignItems="center">
        <Controller
          name={fromName}
          control={control}
          render={({ field, fieldState }) => (
            <PickerComponent
              value={field.value ? new Date(field.value as string) : null}
              onChange={(date: Date | null) => field.onChange(date ? date.toISOString() : '')}
              slotProps={{
                textField: {
                  fullWidth: true,
                  size: 'small',
                  error: Boolean(fieldState.error),
                  helperText: fieldState.error?.message,
                },
              }}
            />
          )}
        />
        <Typography variant="body2" color="text.secondary" sx={{ flexShrink: 0 }}>
          to
        </Typography>
        <Controller
          name={toName}
          control={control}
          render={({ field, fieldState }) => (
            <PickerComponent
              value={field.value ? new Date(field.value as string) : null}
              onChange={(date: Date | null) => field.onChange(date ? date.toISOString() : '')}
              slotProps={{
                textField: {
                  fullWidth: true,
                  size: 'small',
                  error: Boolean(fieldState.error),
                  helperText: fieldState.error?.message,
                },
              }}
            />
          )}
        />
      </Stack>
    );
  }

  return (
    <Stack direction="row" spacing={1} alignItems="center">
      <Controller
        name={fromName}
        control={control}
        render={({ field, fieldState }) => (
          <TextField
            {...field}
            value={field.value ?? ''}
            type="number"
            size="small"
            fullWidth
            error={Boolean(fieldState.error)}
            helperText={fieldState.error?.message}
            InputProps={
              kind === 'amount' && currencyAdornment
                ? { startAdornment: <InputAdornment position="start">{currencyAdornment}</InputAdornment> }
                : undefined
            }
          />
        )}
      />
      <Typography variant="body2" color="text.secondary" sx={{ flexShrink: 0 }}>
        to
      </Typography>
      <Controller
        name={toName}
        control={control}
        render={({ field, fieldState }) => (
          <TextField
            {...field}
            value={field.value ?? ''}
            type="number"
            size="small"
            fullWidth
            error={Boolean(fieldState.error)}
            helperText={fieldState.error?.message}
            InputProps={
              kind === 'amount' && currencyAdornment
                ? { startAdornment: <InputAdornment position="start">{currencyAdornment}</InputAdornment> }
                : undefined
            }
          />
        )}
      />
    </Stack>
  );
}
