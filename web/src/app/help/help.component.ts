import { Component, computed, inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { I18nService } from '../i18n/i18n.service';
import { HELP } from '../i18n/help-content';

@Component({
  selector: 'app-help',
  standalone: true,
  template: `
    <div class="help">
      <h2>{{ content().title }}</h2>
      <p class="intro">{{ content().intro }}</p>

      <nav class="toc">
        @for (s of sections(); track s.id) {
          <a href="javascript:void(0)" (click)="scrollTo(s.id)">{{ s.title }}</a>
        }
      </nav>

      @for (s of sections(); track s.id) {
        <section [id]="'help-' + s.id">
          <h3>{{ s.title }}</h3>
          @for (p of s.paragraphs ?? []; track $index) {
            <p>{{ p }}</p>
          }
          @if (s.steps?.length) {
            <ol>
              @for (step of s.steps!; track $index) {
                <li>{{ step }}</li>
              }
            </ol>
          }
        </section>
      }
    </div>
  `,
  styles: [`
    .help { max-width: 760px; margin: 0 auto; padding: 1rem; font-size: 1.05rem; line-height: 1.55; }
    .intro { color: #4b5563; }
    .toc { display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; margin: 1rem 0 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid #e5e7eb; }
    section { margin-bottom: 1.75rem; scroll-margin-top: 4rem; }
    h3 { margin-bottom: 0.4rem; color: #264653; }
    ol { padding-left: 1.3rem; }
    li { margin-bottom: 0.35rem; }
  `]
})
export class HelpComponent {
  private auth = inject(AuthService);
  private i18n = inject(I18nService);

  private roleNum = computed(() => {
    const map: Record<string, number> = { OE: 0, TL: 1, AD: 2 };
    return map[this.auth.currentUser()?.role ?? ''] ?? 0;
  });

  content = computed(() => HELP[this.i18n.lang()]);
  sections = computed(() => this.content().sections.filter(s => s.minRole <= this.roleNum()));

  scrollTo(id: string) {
    document.getElementById('help-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
