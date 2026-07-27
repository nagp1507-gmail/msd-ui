/**
 * Every supported input type the dynamic search form knows how to render.
 * Adding a field to the form NEVER requires adding a new type here unless
 * it is a genuinely new kind of control.
 */
export type SearchFieldType =
  | 'text'
  | 'select'
  | 'multiselect'
  | 'autocomplete'
  | 'date'
  | 'daterange'
  | 'datetimerange'
  | 'number'
  | 'numberrange'
  | 'amountrange'
  | 'checkbox'
  | 'radio'
  | 'textarea';

export interface SelectOption {
  label: string;
  value: string;
}

/** Grid span, expressed the same way for every breakpoint MUI supports. */
export interface FieldGrid {
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
}

export type MatchMode = 'exact' | 'wildcard' | 'range';

/**
 * Declarative validation rules. The zod schema builder (see
 * utils/buildValidationSchema.ts) reads this object and produces the
 * matching zod schema - no per-field validation code is ever hand-written.
 */
export interface FieldValidationRules {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  patternMessage?: string;
  min?: number;
  max?: number;
  /** For range fields: enforce from <= to */
  fromLessThanOrEqualTo?: boolean;
}

export interface SearchFieldConfig {
  /** Unique field name. For range fields this is the base name; the actual
   *  form keys become `${name}From` and `${name}To`. */
  name: string;
  label: string;
  type: SearchFieldType;
  grid: FieldGrid;
  matchMode?: MatchMode;
  placeholder?: string;
  helperText?: string;
  /** Static options. Omit when options should be fetched via a lookup query. */
  options?: SelectOption[];
  /** Key used to fetch options dynamically through useDropdownOptions(). */
  optionsLookupKey?: LookupKey;
  validation?: FieldValidationRules;
  /** Whether this field supports multiple repeated occurrences in the source
   *  message (e.g. field 98A / 22A on category 5 messages). Informational -
   *  surfaced as helper text in the UI. */
  repeatable?: boolean;
  disabled?: boolean;
  defaultValue?: unknown;
}

export type LookupKey =
  | 'currencies'
  | 'applications'
  | 'directions'
  | 'statuses'
  | 'indicators'
  | 'parties'
  | 'orderStatuses';
