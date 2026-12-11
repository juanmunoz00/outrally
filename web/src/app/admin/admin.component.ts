import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { AuthService } from '../services/auth.service';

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
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent implements OnInit {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private url = `${environment.apiUrl}/api/admin`;

  users = signal<UserRow[]>([]);
  loading = signal(false);
  busy = signal<Record<string, boolean>>({});
  error = signal('');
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

  roleLabel(role: number): string {
    return ['Member', 'Team Lead', 'Admin'][role] ?? '?';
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
      error: () => { this.error.set('Failed to load users.'); this.loading.set(false); }
    });
  }

  private run(u: UserRow, req: any) {
    this.busy.update(b => ({ ...b, [u.id]: true }));
    req.subscribe({
      next: () => { this.busy.update(b => ({ ...b, [u.id]: false })); this.loadUsers(); },
      error: () => { this.busy.update(b => ({ ...b, [u.id]: false })); this.error.set('Action failed.'); }
    });
  }

  promote(u: UserRow) {
    const label = this.roleLabel(u.role + 1);
    if (!confirm(`Promote ${u.firstName} ${u.lastName} to ${label}?`)) return;
    this.run(u, this.http.put(`${this.url}/users/${u.id}/role`, { newRole: u.role + 1 }));
  }

  remove(u: UserRow) {
    if (!confirm(`Remove ${u.firstName} ${u.lastName} from the group? They won't be able to log in.`)) return;
    this.run(u, this.http.put(`${this.url}/users/${u.id}/deactivate`, {}));
  }

  reactivate(u: UserRow) {
    this.run(u, this.http.put(`${this.url}/users/${u.id}/reactivate`, {}));
  }
}