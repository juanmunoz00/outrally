import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { I18nService } from '../i18n/i18n.service';
import { TranslatePipe } from '../i18n/translate.pipe';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, TranslatePipe],
  styleUrl: './navbar.component.scss',
  template: `
    <nav class="navbar">
      <span class="brand" routerLink="/activities">Outrally</span>
      <div class="nav-right">
        @if (auth.currentUser()) {
          <span class="user-info">
            {{ auth.currentUser()!.firstName }}
            <span class="role-badge">{{ auth.currentUser()!.role }}</span>
          </span>

          @if (auth.currentUser()!.role === 'AD') {
            <a routerLink="/admin" routerLinkActive="active">{{ 'nav.admin' | t }}</a>
          }
          <a routerLink="/profile" routerLinkActive="active">{{ 'nav.profile' | t }}</a>
          <a routerLink="/help" routerLinkActive="active">{{ 'nav.help' | t }}</a>
        }

        

        <div class="lang-toggle" role="group" aria-label="Language">
          <button type="button" [class.active]="i18n.lang() === 'en'" (click)="i18n.setLang('en')">EN</button>
          <button type="button" [class.active]="i18n.lang() === 'es'" (click)="i18n.setLang('es')">ES</button>
        </div>

        @if (auth.currentUser()) {
          <button (click)="logout()">{{ 'nav.logout' | t }}</button>
        }
      </div>
    </nav>
  `
})
export class NavbarComponent {
  auth = inject(AuthService);
  i18n = inject(I18nService);
  router = inject(Router);
  logout() { this.auth.logout(); this.router.navigate(['/login']); }
}
