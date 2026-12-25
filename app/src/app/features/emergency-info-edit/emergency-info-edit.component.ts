import { Component, inject, OnInit, signal } from '@angular/core';
import { BloodTypeSelectComponent } from '../../components/blood-type-select/blood-type-select.component';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { EmergencyContactComponent } from '../../components/emergency-contact/emergency-contact.component';
import { PrescriptionComponent } from '../../components/prescription/prescription.component';
import { QrCodeService } from '../../services/qr-code.service';
import { StlService } from '../../services/stl.service';
import { downloadBlob } from '../../utils/download.utils';
import { AuthStore } from '../../store/auth.store';
import { UserProfileService } from '../../services/user-profile.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { UserProfileUpdateRequest } from '../../models/user-profile.model';
import { format } from 'date-fns';
import { SpinnerComponent } from '../../components/spinner/spinner.component';
import { BloodType } from '../../models/blood-type.model';
import { Prescription } from '../../models/prescription.model';
import { Router } from '@angular/router';
import { EmergencyContact } from '../../models/emergency-contact.model';

@Component({
  selector: 'app-emergency-info-edit',
  imports: [
    ReactiveFormsModule,
    BloodTypeSelectComponent,
    MatButton,
    PrescriptionComponent,
    EmergencyContactComponent,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    SpinnerComponent,
  ],
  templateUrl: './emergency-info-edit.component.html',
  styleUrl: './emergency-info-edit.component.scss',
})
export class EmergencyInfoEditComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly qrCodeService = inject(QrCodeService);
  private readonly stlService = inject(StlService);
  private readonly authStore = inject(AuthStore);
  private readonly userProfileService = inject(UserProfileService);
  private readonly router = inject(Router);

  isLoading = signal(true);

  form = this.fb.group({
    firstName: [null as string | null, Validators.maxLength(100)],
    lastName: [null as string | null, Validators.maxLength(100)],
    dateOfBirth: [null as string | null],
    bloodType: [null as BloodType | null],
    prescriptions: this.fb.array([]),
    emergencyContacts: this.fb.array([]),
  });

  existingPrescriptions: Prescription[] = [];
  newPrescriptionRows: number[] = [0];

  existingEmergencyContacts: EmergencyContact[] = [];
  newEmergencyContactRows: number[] = [0];

  get prescriptions(): FormArray {
    return this.form.get('prescriptions') as FormArray;
  }

  get emergencyContacts(): FormArray {
    return this.form.get('emergencyContacts') as FormArray;
  }

  ngOnInit(): void {
    const userId = this.authStore.userId();
    if (userId) {
      this.userProfileService.getById(userId).subscribe((userProfile) => {
        this.form.patchValue({
          firstName: userProfile.firstName,
          lastName: userProfile.lastName,
          dateOfBirth: userProfile.dateOfBirth,
          bloodType: userProfile.bloodType,
        });

        this.existingPrescriptions = userProfile.prescriptions ?? [];
        this.existingPrescriptions.forEach((prescription) => {
          this.prescriptions.push(this.createPrescriptionGroup(prescription));
        });
        
        this.existingEmergencyContacts = userProfile.emergencyContacts ?? [];
        this.existingEmergencyContacts.forEach((contact) => {
          this.emergencyContacts.push(this.createEmergencyContactGroup(contact));
        });

        this.isLoading.set(false);
      });
    }
  }

  onPrescriptionAdded(prescription: Prescription): void {
    this.prescriptions.push(this.createPrescriptionGroup(prescription));
    this.newPrescriptionRows.push(this.newPrescriptionRows.length);
  }

  onRemovePrescription(index: number): void {
    this.existingPrescriptions.splice(index, 1);
    this.prescriptions.removeAt(index);
  }

  onRemoveNewPrescriptionRow(index: number): void {
    const formIndex = this.existingPrescriptions.length + index;
    this.newPrescriptionRows.splice(index, 1);
    this.prescriptions.removeAt(formIndex);
  }

  onEmergencyContactAdded(contact: EmergencyContact): void {
    this.emergencyContacts.push(this.createEmergencyContactGroup(contact));
    this.newEmergencyContactRows.push(this.newEmergencyContactRows.length);
  }

  onRemoveEmergencyContact(index: number): void {
    this.existingEmergencyContacts.splice(index, 1);
    this.emergencyContacts.removeAt(index);
  }

  onRemoveNewEmergencyContactRow(index: number): void {
    const formIndex = this.existingEmergencyContacts.length + index;
    this.newEmergencyContactRows.splice(index, 1);
    this.emergencyContacts.removeAt(formIndex);
  }

  private createPrescriptionGroup(prescription: Prescription): FormGroup {
    return this.fb.group({
      medicationName: [prescription.medicationName],
      dosageAmount: [prescription.dosageAmount],
      dosageUnit: [prescription.dosageUnit],
      dailySchedule: this.fb.group({
        morning: [prescription.dailySchedule.morning],
        afternoon: [prescription.dailySchedule.afternoon],
        evening: [prescription.dailySchedule.evening],
        night: [prescription.dailySchedule.night],
      }),
      indication: [prescription.indication],
    });
  }

  private createEmergencyContactGroup(contact: EmergencyContact): FormGroup {
    return this.fb.group({
      name: [contact.name],
      phoneNumber: [contact.phoneNumber],
      relationship: [contact.relationship],
    });
  }

  onSubmit(): void {
    if (this.form.valid) {
      const userId = this.authStore.userId();
      const { firstName, lastName, dateOfBirth, bloodType, prescriptions, emergencyContacts } = this.form.value;
      const updateRequest: UserProfileUpdateRequest = {
        firstName: firstName ?? undefined,
        lastName: lastName ?? undefined,
        dateOfBirth: dateOfBirth ? format(new Date(dateOfBirth), 'yyyy-MM-dd') : undefined,
        bloodType: bloodType ?? undefined,
        prescriptions: (prescriptions as Prescription[]) ?? [],
        emergencyContacts: (emergencyContacts as EmergencyContact[]) ?? [],
      };

      this.userProfileService.update(userId!, updateRequest).subscribe();
    }
  }

  onLogout(): void {
    this.authStore.logout();
    this.router.navigate(['login']);
  }

  onExportStl(): void {
    const userId = this.authStore.userId();
    const url = `${window.location.origin}/${userId}`;
    const grid = this.qrCodeService.generateQrCode(url);
    const { black, white } = this.stlService.generateStlFile(grid);
    downloadBlob(black, 'emergency-info-black.stl');
    downloadBlob(white, 'emergency-info-white.stl');
  }
}
