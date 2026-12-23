import { Routes } from '@angular/router';
import { EmergencyInfoEditComponent } from './features/emergency-info-edit/emergency-info-edit.component';
import { EmergencyInfoViewComponent } from './features/emergency-info-view/emergency-info-view.component';
import { LoginComponent } from './features/login/login.component';
import { RegisterComponent } from './features/register/register.component';
import { authGuard } from './guards/auth.guard';
import { alreadyLoggedInGuard } from './guards/already-logged-in.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, canActivate: [alreadyLoggedInGuard] },
  { path: 'register', component: RegisterComponent, canActivate: [alreadyLoggedInGuard] },
  { path: 'edit', component: EmergencyInfoEditComponent, canActivate: [authGuard] },
  { path: ':id', component: EmergencyInfoViewComponent },
  { path: '', redirectTo: 'edit', pathMatch: 'full' },
  { path: '**', redirectTo: 'edit' },
];
