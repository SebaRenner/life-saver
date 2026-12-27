import { Component, computed, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { EmergencyContact } from '../../models/emergency-contact.model';

@Component({
  imports: [MatIcon],
  selector: 'app-emergency-contact-display',
  styleUrl: './emergency-contact-display.component.scss',
  templateUrl: './emergency-contact-display.component.html',
})
export class EmergencyContactDisplayComponent {
  contact = input.required<EmergencyContact>();

  telLink = computed(() => `tel:${this.contact().phoneNumber.replace(/[^\d+]/g, '')}`);
}
