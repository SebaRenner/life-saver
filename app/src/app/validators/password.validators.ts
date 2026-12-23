import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const PASSWORD_MIN_LENGTH = 6;

export const passwordStrength = (control: AbstractControl<string | null>): ValidationErrors | null => {
  const value = control.value;
  if (!value) {
    return null; // leave empty values to Validators.required
  }

  const errors: ValidationErrors = {
    ...(value.length < PASSWORD_MIN_LENGTH && { minlength: true }),
    ...(!/[a-z]/.test(value) && { lowercase: true }),
    ...(!/[A-Z]/.test(value) && { uppercase: true }),
    ...(!/\d/.test(value) && { digit: true }),
    ...(!/[^a-zA-Z0-9]/.test(value) && { special: true }),
  };

  return Object.keys(errors).length ? errors : null;
};

export const passwordsMatch: ValidatorFn = (group: AbstractControl): ValidationErrors | null =>
  group.get('password')?.value === group.get('confirmPassword')?.value ? null : { passwordMismatch: true };
