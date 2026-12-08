import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

function alphanumericValidator(control: AbstractControl) {
  const valid = /^[a-zA-Z0-9]{3,20}$/.test(control.value ?? '');
  return valid ? null : { alphanumeric: true };
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <h2>Create Account</h2>
      @if (success()) {
        <p class="success">{{ success() }}</p>
        <p><a routerLink="/login">Go to Sign In</a></p>
      } @else {
        <form [formGroup]="form" (ngSubmit)="submit()">
          <input formControlName="firstName" placeholder="First Name" required />
          <input formControlName="lastName" placeholder="Last Name" required />
          <input formControlName="email" type="email" placeholder="Email" required />
          <input formControlName="username" placeholder="Username (3–20 chars, letters and numbers only)" required />
          @if (form.get('username')?.invalid && form.get('username')?.touched) {
            <div class="error">3–20 characters, letters and numbers only.</div>
          }
          <div *ngIf="error()" class="error">{{ error() }}</div>
          <button type="submit" [disabled]="form.invalid || loading()">
            {{ loading() ? 'Creating...' : 'Create Account' }}
          </button>
        </form>
        <p>Already have an account? <a routerLink="/login">Sign in</a></p>
      }
    </div>
  `
})
export class RegisterComponent {
  form: FormGroup;
  loading = signal(false);
  error = signal('');
  success = signal('');

  constructor(private fb: FormBuilder, private auth: AuthService) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      username: ['', [Validators.required, alphanumericValidator]]
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set('');
    const { email, username, firstName, lastName } = this.form.value;
    this.auth.register(username, email, firstName, lastName).subscribe({
      next: () => {
        this.success.set('Account created! Check your email for your temporary password.');
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set(e.error?.message ?? 'Registration failed. Try a different username or email.');
        this.loading.set(false);
      }
    });
  }
}
