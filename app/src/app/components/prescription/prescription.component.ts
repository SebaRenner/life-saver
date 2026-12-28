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
import { DosageUnit, DosageUnitLabels, Prescription } from '../../models/prescription.model';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButton } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-prescription',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButton],
  templateUrl: './prescription.component.html',
  styleUrl: './prescription.component.scss',
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => PrescriptionComponent), multi: true },
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => PrescriptionComponent), multi: true },
  ],
})
export class PrescriptionComponent implements ControlValueAccessor, Validator {
  private readonly fb = inject(FormBuilder);
  protected readonly maxIndicationLength = 400;
  protected readonly dosageUnits = Object.values(DosageUnit);
  protected readonly dosageUnitLabels = DosageUnitLabels;

  removePrescription = output<void>();

  protected readonly form = this.fb.group({
    medicationName: [null as string | null, Validators.required],
    dosageAmount: [null as number | null, Validators.required],
    dosageUnit: [null as DosageUnit | null, Validators.required],
    dailySchedule: this.fb.group({
      morning: [0, [Validators.required, Validators.min(0)]],
      afternoon: [0, [Validators.required, Validators.min(0)]],
      evening: [0, [Validators.required, Validators.min(0)]],
      night: [0, [Validators.required, Validators.min(0)]],
    }),
    indication: [null as string | null, Validators.maxLength(this.maxIndicationLength)],
  });

  // =============================================
  // ControlValueAccessor
  // =============================================

  writeValue(value: Prescription | null): void {
    if (value) {
      this.form.patchValue(value, { emitEvent: false });
    }
  }

  registerOnChange(fn: (value: Prescription) => void): void {
    this.form.valueChanges.subscribe((value) => fn(value as Prescription));
  }

  registerOnTouched(): void {}

  // =============================================
  // Validator
  // =============================================

  validate(): ValidationErrors | null {
    return this.form.valid ? null : { invalidPrescription: true };
  }
}
