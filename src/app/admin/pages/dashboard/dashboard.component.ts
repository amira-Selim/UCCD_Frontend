import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardAdminService, DashboardStats } from '../../../core/services/admin/dashboard-admin.service';
import { StatCardComponent } from '../../../shared/components/stat-card/stat-card.component';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, StatCardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private readonly dashboardService = inject(DashboardAdminService);
  private readonly notify = inject(NotificationService);

  loading = signal(true);
  error = signal<string | null>(null);
  stats = signal<DashboardStats | null>(null);

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.loading.set(true);
    this.error.set(null);
    this.dashboardService.getStats().subscribe({
      next: (data) => {
        this.stats.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load dashboard statistics.');
        this.loading.set(false);
        this.notify.error('Could not load dashboard statistics.');
      }
    });
  }

  maxCount(items: { count: number }[] | undefined): number {
    if (!items || items.length === 0) return 1;
    return Math.max(...items.map(i => i.count), 1);
  }
}
