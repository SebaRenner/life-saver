import { Component, forwardRef, inject, output } from '@angular/core';
import {
  ControlValueAccessor,
  FormBuilder,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
  ValidationErrors,
  Validator,
  Validators,
} from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { EmergencyContact } from '../../models/emergency-contact.model';

@Component({
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButton],
  selector: 'app-emergency-contact',
  styleUrl: './emergency-contact.component.scss',
  templateUrl: './emergency-contact.component.html',
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => EmergencyContactComponent), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => EmergencyContactComponent), multi: true },
  ],
})
export class EmergencyContactComponent implements ControlValueAccessor, Validator {
  private readonly fb = inject(FormBuilder);
  protected readonly maxNameLength = 200;
  protected readonly maxPhoneNumberLength = 30;
  protected readonly maxRelationshipLength = 50;

  removeEmergencyContact = output<void>();

  protected readonly form = this.fb.group({
    name: [null as string | null, [Validators.required, Validators.maxLength(this.maxNameLength)]],
    phoneNumber: [null as string | null, [Validators.required, Validators.maxLength(this.maxPhoneNumberLength)]],
    relationship: [null as string | null, Validators.maxLength(this.maxRelationshipLength)],
  });

  // =============================================
  // ControlValueAccessor
  // =============================================

  writeValue(value: EmergencyContact | null): void {
    if (value) {
      this.form.patchValue(value, { emitEvent: false });
    }
  }

  registerOnChange(fn: (value: EmergencyContact) => void): void {
    this.form.valueChanges.subscribe((value) => fn(value as EmergencyContact));
  }

  registerOnTouched(): void {}

  // =============================================
  // Validator
  // =============================================

  validate(): ValidationErrors | null {
    return this.form.valid ? null : { invalidEmergencyContact: true };
  }
}
