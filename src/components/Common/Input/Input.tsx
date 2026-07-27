import TextField, { type TextFieldProps } from '@mui/material/TextField';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';

export interface InputProps<TFieldValues extends FieldValues> extends Omit<TextFieldProps, 'name'> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
}

/**
 * Reusable text input wired to react-hook-form via Controller.
 * Every text-like field in the dynamic form renders through this component.
 */
export function Input<TFieldValues extends FieldValues>({
  name,
  control,
  ...rest
}: InputProps<TFieldValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          {...field}
          {...rest}
          fullWidth
          value={field.value ?? ''}
          error={Boolean(fieldState.error)}
          helperText={fieldState.error?.message ?? rest.helperText}
        />
      )}
    />
  );
}
