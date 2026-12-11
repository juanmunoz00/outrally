import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { AuthService } from '../services/auth.service';
import { I18nService } from '../i18n/i18n.service';
import { TranslatePipe } from '../i18n/translate.pipe';

interface UserRow {
  id: string;
  userName: string;
  email: string;
  firstName: string;
  lastName: string;
  role: number; // 0=OE, 1=TL, 2=AD
  isActive: boolean;
}

type Filter = 'all' | 'ad' | 'tl' | 'oe' | 'inactive';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent implements OnInit {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private i18n = inject(I18nService);
  private url = `${environment.apiUrl}/api/admin`;

  users = signal<UserRow[]>([]);
  loading = signal(false);
  busy = signal<Record<string, boolean>>({});
  error = signal(''); // holds a translation key, translated in the template
  filter = signal<Filter>('all');
  search = signal('');

  filtered = computed(() => {
    const q = this.search().trim().toLowerCase();
    const f = this.filter();
    const roleOf: Record<string, number> = { ad: 2, tl: 1, oe: 0 };
    return this.users().filter(u => {
      const okFilter =
        f === 'all' ? true :
        f === 'inactive' ? !u.isActive :
        u.isActive && u.role === roleOf[f];
      const okSearch = !q ||
        [u.userName, u.email, u.firstName, u.lastName].some(v => v?.toLowerCase().includes(q));
      return okFilter && okSearch;
    });
  });

  /** Returns a translation key; the template applies the `t` pipe. */
  roleLabel(role: number): string {
    return ['role.member', 'role.lead', 'role.admin'][role] ?? '?';
  }

  promoteLabel(u: UserRow): string {
    return this.i18n.t('admin.promoteTo', { role: this.i18n.t(this.roleLabel(u.role + 1)) });
  }

  rowClass(u: UserRow): string {
    if (!u.isActive) return 'row-inactive';
    return ['row-oe', 'row-tl', 'row-ad'][u.role] ?? '';
  }

  isSelf(u: UserRow): boolean {
    return u.email?.toLowerCase() === this.auth.currentUser()?.email?.toLowerCase();
  }

  canPromote(u: UserRow): boolean {
    return u.isActive && (u.role === 0 || u.role === 1);
  }

  ngOnInit() { this.loadUsers(); }

  loadUsers() {
    this.loading.set(true);
    this.http.get<UserRow[]>(`${this.url}/users`).subscribe({
      next: users => { this.users.set(users); this.loading.set(false); },
      error: () => { this.error.set('admin.loadError'); this.loading.set(false); }
    });
  }

  private run(u: UserRow, req: any) {
    this.busy.update(b => ({ ...b, [u.id]: true }));
    req.subscribe({
      next: () => { this.busy.update(b => ({ ...b, [u.id]: false })); this.loadUsers(); },
      error: () => { this.busy.update(b => ({ ...b, [u.id]: false })); this.error.set('admin.actionError'); }
    });
  }

  promote(u: UserRow) {
    const name = `${u.firstName} ${u.lastName}`;
    const role = this.i18n.t(this.roleLabel(u.role + 1));
    if (!confirm(this.i18n.t('admin.confirmPromote', { name, role }))) return;
    this.run(u, this.http.put(`${this.url}/users/${u.id}/role`, { newRole: u.role + 1 }));
  }

  remove(u: UserRow) {
    const name = `${u.firstName} ${u.lastName}`;
    if (!confirm(this.i18n.t('admin.confirmRemove', { name }))) return;
    this.run(u, this.http.put(`${this.url}/users/${u.id}/deactivate`, {}));
  }

  reactivate(u: UserRow) {
    this.run(u, this.http.put(`${this.url}/users/${u.id}/reactivate`, {}));
  }
}
