import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <h2>Sign In</h2>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <input formControlName="username" placeholder="Username" required />
        <input formControlName="password" type="password" placeholder="Password" required />
        <div *ngIf="error()" class="error">{{ error() }}</div>
        <button type="submit" [disabled]="form.invalid || loading()">
          {{ loading() ? 'Signing in...' : 'Sign In' }}
        </button>
      </form>
      <p>No account? <a routerLink="/register">Register</a></p>
      <p><a routerLink="/forgot-password">Forgot password?</a></p>
    </div>
  `
})
export class LoginComponent {
  form: FormGroup;
  loading = signal(false);
  error = signal('');

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set('');
    const { username, password } = this.form.value;
    this.auth.login(username, password).subscribe({
      next: (res) => {
      if (res.mustChangePassword) {
        this.router.navigate(['/change-password']);
      } else {
        this.router.navigate(['/activities']);
      }
    },
      error: () => {
        this.error.set('Invalid username or password.');
        this.loading.set(false);
      }
    });
  }
}
