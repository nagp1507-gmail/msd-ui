import { z, type ZodTypeAny } from 'zod';
import type { SearchFieldConfig } from '../types';
import { VALIDATION_MESSAGES } from '../constants/validationMessages.config';

const RANGE_TYPES = new Set(['daterange', 'datetimerange', 'numberrange', 'amountrange']);

/**
 * Builds a single zod schema for a non-range field, based purely on its
 * declarative validation rules. No field-specific code branches here.
 */
function buildPrimitiveSchema(field: SearchFieldConfig): ZodTypeAny {
  const rules = field.validation ?? {};
  const isNumeric = field.type === 'number';

  let schema: ZodTypeAny;

  if (isNumeric) {
    let numberSchema = z.coerce.number({ invalid_type_error: VALIDATION_MESSAGES.invalidNumber });
    if (rules.min !== undefined) numberSchema = numberSchema.min(rules.min, VALIDATION_MESSAGES.min(rules.min));
    if (rules.max !== undefined) numberSchema = numberSchema.max(rules.max, VALIDATION_MESSAGES.max(rules.max));
    schema = numberSchema;
  } else if (field.type === 'multiselect') {
    schema = z.array(z.string()).default([]);
  } else if (field.type === 'checkbox') {
    schema = z.boolean().default(false);
  } else {
    let stringSchema = z.string();
    if (rules.minLength !== undefined) {
      stringSchema = stringSchema.min(rules.minLength, VALIDATION_MESSAGES.minLength(rules.minLength));
    }
    if (rules.maxLength !== undefined) {
      stringSchema = stringSchema.max(rules.maxLength, VALIDATION_MESSAGES.maxLength(rules.maxLength));
    }
    if (rules.pattern) {
      stringSchema = stringSchema.regex(rules.pattern, rules.patternMessage ?? VALIDATION_MESSAGES.invalidFormat);
    }
    schema = stringSchema;
  }

  if (!rules.required) {
    schema = schema.optional().or(z.literal(''));
  } else {
    // Re-apply a required check for strings so empty string is rejected.
    if (!isNumeric && field.type !== 'multiselect' && field.type !== 'checkbox') {
      schema = (schema as z.ZodString).min(1, VALIDATION_MESSAGES.required);
    }
  }

  return schema;
}

/**
 * Builds the pair of schemas (`${name}From`, `${name}To`) for a range field,
 * and returns the object shape to merge into the parent schema.
 */
function buildRangeShape(field: SearchFieldConfig): Record<string, ZodTypeAny> {
  const isDateRange = field.type === 'daterange' || field.type === 'datetimerange';
  const baseSchema = isDateRange
    ? z.string().optional().or(z.literal(''))
    : z.coerce.number().optional();

  return {
    [`${field.name}From`]: baseSchema,
    [`${field.name}To`]: baseSchema,
  };
}

export function buildValidationSchema(fields: SearchFieldConfig[]) {
  const shape: Record<string, ZodTypeAny> = {};
  const rangeFieldNames: string[] = [];

  fields.forEach((field) => {
    if (RANGE_TYPES.has(field.type)) {
      Object.assign(shape, buildRangeShape(field));
      if (field.validation?.fromLessThanOrEqualTo) {
        rangeFieldNames.push(field.name);
      }
    } else {
      shape[field.name] = buildPrimitiveSchema(field);
    }
  });

  let schema = z.object(shape);

  // Attach cross-field refinements for every range field that requires from <= to.
  rangeFieldNames.forEach((name) => {
    schema = schema.superRefine((values, ctx) => {
      const record = values as Record<string, unknown>;
      const from = record[`${name}From`];
      const to = record[`${name}To`];
      if (from === undefined || from === '' || to === undefined || to === '') return;

      const fromComparable = from instanceof Date ? from.getTime() : from;
      const toComparable = to instanceof Date ? to.getTime() : to;

      if (
        typeof fromComparable === typeof toComparable &&
        (fromComparable as number | string) > (toComparable as number | string)
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: VALIDATION_MESSAGES.fromLessThanTo,
          path: [`${name}To`],
        });
      }
    }) as unknown as typeof schema;
  });

  return schema;
}

export type SearchFormSchema = ReturnType<typeof buildValidationSchema>;
