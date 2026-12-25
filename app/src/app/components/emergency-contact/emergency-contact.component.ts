import { Component, inject, input, OnInit, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { EmergencyContact } from '../../models/emergency-contact.model';

@Component({
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButton],
  selector: 'app-emergency-contact',
  styleUrl: './emergency-contact.component.scss',
  templateUrl: './emergency-contact.component.html',
})
export class EmergencyContactComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  protected readonly maxNameLength = 200;
  protected readonly maxPhoneNumberLength = 30;
  protected readonly maxRelationshipLength = 50;

  emergencyContact = input<EmergencyContact>();
  addEmergencyContact = output<EmergencyContact>();
  removeEmergencyContact = output<void>();

  form = this.fb.group({
    name: [null as string | null, [Validators.required, Validators.maxLength(this.maxNameLength)]],
    phoneNumber: [null as string | null, [Validators.required, Validators.maxLength(this.maxPhoneNumberLength)]],
    relationship: [null as string | null, Validators.maxLength(this.maxRelationshipLength)],
  });

  ngOnInit(): void {
    const emergencyContact = this.emergencyContact();
    if (emergencyContact) {
      this.form.patchValue(emergencyContact);
      this.form.disable();
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      const emergencyContact = this.form.value as EmergencyContact;
      this.addEmergencyContact.emit(emergencyContact);
      this.form.disable();
    }
  }
}
