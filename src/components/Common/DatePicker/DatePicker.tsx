import { DatePicker as MuiDatePicker, DateTimePicker as MuiDateTimePicker } from '@mui/x-date-pickers';
import TextField from '@mui/material/TextField';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';

export interface DatePickerProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
  withTime?: boolean;
  disabled?: boolean;
}

/**
 * Reusable date / date-time picker wired to react-hook-form.
 * Values are stored as ISO strings so they serialize cleanly to the
 * mock layer today and a real API tomorrow.
 */
export function DatePicker<TFieldValues extends FieldValues>({
  name,
  control,
  label,
  withTime = false,
  disabled,
}: DatePickerProps<TFieldValues>) {
  const PickerComponent = withTime ? MuiDateTimePicker : MuiDatePicker;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <PickerComponent
          label={label}
          value={field.value ? new Date(field.value as string) : null}
          onChange={(date: Date | null) => {
            field.onChange(date ? date.toISOString() : '');
          }}
          disabled={disabled}
          slots={{ textField: TextField }}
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
  );
}
