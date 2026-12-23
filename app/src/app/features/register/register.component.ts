import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { HeaderComponent } from '../../components/header/header.component';
import { AuthStore } from '../../store/auth.store';
import {
  PASSWORD_MIN_LENGTH,
  passwordsMatch,
  passwordStrength,
} from '../../validators/password.validators';

interface ApiAuthError {
  code: string;
  description: string;
}

@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
    RouterLink,
    HeaderComponent,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  readonly registerForm: FormGroup;
  readonly passwordMinLength = PASSWORD_MIN_LENGTH;
  readonly errorMessages = signal<string[]>([]);

  private readonly authService = inject(AuthService);
  private readonly authStore = inject(AuthStore);
  private readonly router = inject(Router);

  constructor(fb: FormBuilder) {
    this.registerForm = fb.group(
      {
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, passwordStrength]],
        confirmPassword: ['', Validators.required],
        acceptDisclaimer: [false, Validators.requiredTrue],
      },
      { validators: passwordsMatch },
    );

    this.registerForm.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => this.errorMessages.set([]));
  }

  onSubmit() {
    if (this.registerForm.valid) {
      const { email, password } = this.registerForm.value;
      this.errorMessages.set([]);
      
      this.authService.register(email, password).subscribe({
        next: (response) => {
          this.authStore.login(response.userId);
          this.router.navigate(['edit']);
        },
        error: (err: HttpErrorResponse) => {
          const apiErrors =
            err.status === 400 && Array.isArray(err.error) ? (err.error as ApiAuthError[]) : [];
          this.errorMessages.set(
            apiErrors.length
              ? apiErrors.map((e) => e.description)
              : ['Something went wrong, please try again later.'],
          );
        },
      });
    }
  }
}
