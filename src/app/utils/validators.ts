import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function exactLength(length: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    return control.value.length === length
      ? null
      : { exactLength: { required: length, actual: control.value.length } };
  };
}

export function range(min: number, max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control.value === null || control.value === undefined || control.value === '') {
      return null;
    }
    const value = Number(control.value);
    if (isNaN(value)) {
      return { range: { min, max, actual: control.value } };
    }
    return value >= min && value <= max
      ? null
      : { range: { min, max, actual: value } };
  };
}

export function validDate(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    const date = new Date(control.value);
    return !isNaN(date.getTime())
      ? null
      : { invalidDate: { value: control.value } };
  };
}
