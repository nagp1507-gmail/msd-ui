/**
 * Centralized, configurable validation copy. Keeping these as functions/consts
 * (rather than inlined strings inside the schema builder) means wording
 * changes never require touching validation logic.
 */
export const VALIDATION_MESSAGES = {
  required: 'This field is required.',
  invalidNumber: 'Please enter a valid number.',
  invalidFormat: 'The value entered is not in a valid format.',
  fromLessThanTo: '"From" value must be less than or equal to "To" value.',
  minLength: (min: number) => `Must be at least ${min} characters.`,
  maxLength: (max: number) => `Must be no more than ${max} characters.`,
  min: (min: number) => `Must be at least ${min}.`,
  max: (max: number) => `Must be no more than ${max}.`,
};
