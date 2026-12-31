import { AbstractControl, ValidationErrors } from '@angular/forms';

export const requiredText = (control: AbstractControl): ValidationErrors | null =>
  typeof control.value === 'string' && control.value.trim() ? null : { required: true };

export const topicSegment = (control: AbstractControl): ValidationErrors | null =>
  !control.value || /^[^/+#\s]+$/.test(control.value) ? null : { topic: true };
