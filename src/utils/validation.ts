/**
 * Form Validation Utilities
 * Provides field-level validation with helpful error messages
 */

export interface ValidationRule {
  validate: (value: unknown) => boolean;
  message: string;
  suggestions?: string[];
}

export interface ValidationResult {
  isValid: boolean;
  error?: string;
  suggestions?: string[];
}

// Validation rules library
export const ValidationRules = {
  required: (fieldName: string): ValidationRule => ({
    validate: (value) => {
      if (typeof value === 'string') return value.trim().length > 0;
      return !!value;
    },
    message: `${fieldName} is required`,
  }),

  minLength: (min: number, fieldName: string = 'Field'): ValidationRule => ({
    validate: (value) => {
      if (typeof value !== 'string') return false;
      return value.length >= min;
    },
    message: `${fieldName} must be at least ${min} characters`,
    suggestions: [`Add more characters to meet the minimum length`],
  }),

  maxLength: (max: number, fieldName: string = 'Field'): ValidationRule => ({
    validate: (value) => {
      if (typeof value !== 'string') return false;
      return value.length <= max;
    },
    message: `${fieldName} must be no more than ${max} characters`,
  }),

  email: (): ValidationRule => ({
    validate: (value) => {
      if (typeof value !== 'string') return false;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(value);
    },
    message: 'Please enter a valid email address',
    suggestions: ['Make sure email format is: name@example.com'],
  }),

  url: (): ValidationRule => ({
    validate: (value) => {
      if (typeof value !== 'string') return false;
      try {
        new URL(value);
        return true;
      } catch {
        return false;
      }
    },
    message: 'Please enter a valid URL',
    suggestions: ['Include protocol: https://example.com'],
  }),

  pattern: (regex: RegExp, message: string, suggestions?: string[]): ValidationRule => ({
    validate: (value) => {
      if (typeof value !== 'string') return false;
      return regex.test(value);
    },
    message,
    suggestions,
  }),

  custom: (validator: (value: unknown) => boolean, message: string): ValidationRule => ({
    validate: validator,
    message,
  }),
};

/**
 * Validate a single field against multiple rules
 * @param value - The value to validate
 * @param rules - Array of validation rules
 * @returns ValidationResult with error and suggestions
 */
export const validateField = (value: unknown, rules: ValidationRule[]): ValidationResult => {
  for (const rule of rules) {
    if (!rule.validate(value)) {
      return {
        isValid: false,
        error: rule.message,
        suggestions: rule.suggestions,
      };
    }
  }
  return { isValid: true };
};

/**
 * Validate multiple fields
 * @param fields - Object with field names as keys and values to validate
 * @param schema - Object with field names as keys and validation rules as values
 * @returns Object with field errors
 */
export interface ValidationSchema {
  [fieldName: string]: ValidationRule[];
}

export const validateForm = (
  fields: Record<string, unknown>,
  schema: ValidationSchema
): Record<string, ValidationResult> => {
  const errors: Record<string, ValidationResult> = {};

  for (const [fieldName, rules] of Object.entries(schema)) {
    const value = fields[fieldName];
    const result = validateField(value, rules);
    if (!result.isValid) {
      errors[fieldName] = result;
    }
  }

  return errors;
};

/**
 * Pre-built validation schemas for common forms
 */
export const ValidationSchemas = {
  createBug: (): ValidationSchema => ({
    title: [
      ValidationRules.required('Title'),
      ValidationRules.minLength(5, 'Title'),
      ValidationRules.maxLength(200, 'Title'),
    ],
    description: [
      ValidationRules.required('Description'),
      ValidationRules.minLength(10, 'Description'),
      ValidationRules.maxLength(5000, 'Description'),
    ],
    severity: [ValidationRules.required('Severity')],
    status: [ValidationRules.required('Status')],
  }),

  bugUpdate: (): ValidationSchema => ({
    title: [
      ValidationRules.minLength(5, 'Title'),
      ValidationRules.maxLength(200, 'Title'),
    ],
    description: [
      ValidationRules.minLength(10, 'Description'),
      ValidationRules.maxLength(5000, 'Description'),
    ],
  }),
};

/**
 * Real-time validation hook helper
 * Returns a function to check single field
 */
export const createFieldValidator = (rules: ValidationRule[]) => {
  return (value: unknown): ValidationResult => validateField(value, rules);
};

/**
 * Check if form has any errors
 */
export const hasErrors = (errors: Record<string, ValidationResult>): boolean => {
  return Object.values(errors).some((result) => !result.isValid);
};

/**
 * Get all error messages
 */
export const getErrorMessages = (errors: Record<string, ValidationResult>): string[] => {
  return Object.entries(errors)
    .filter(([_, result]) => !result.isValid)
    .map(([fieldName, result]) => `${fieldName}: ${result.error}`);
};

/**
 * Get all suggestions for all fields
 */
export const getAllSuggestions = (errors: Record<string, ValidationResult>): string[] => {
  return Object.entries(errors)
    .filter(([_, result]) => result.suggestions && result.suggestions.length > 0)
    .flatMap(([_, result]) => result.suggestions || []);
};
