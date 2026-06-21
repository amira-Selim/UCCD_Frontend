import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthServiceService } from '../../core/services/auth.service';
import { ToastContainerComponent } from '../../shared/components/toast/toast.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';

interface AdminNavItem {
  label: string;
  icon: string;
  link: string;
}

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet, ToastContainerComponent, ConfirmDialogComponent],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss'
})
export class AdminLayoutComponent implements OnInit {
  readonly auth = inject(AuthServiceService);

  sidebarCollapsed = signal(false);
  mobileSidebarOpen = signal(false);
  
  notifications: any[] = [];
  unreadCount = 0;

  readonly navItems: AdminNavItem[] = [
    { label: 'Dashboard', icon: 'fa-solid fa-gauge-high', link: '/admin/dashboard' },
    { label: 'Students', icon: 'fa-solid fa-user-graduate', link: '/admin/students' },
    { label: 'Courses', icon: 'fa-solid fa-book', link: '/admin/courses' },
    { label: 'Jobs', icon: 'fa-solid fa-briefcase', link: '/admin/jobs' },
    { label: 'Volunteering', icon: 'fa-solid fa-handshake-angle', link: '/admin/volunteers' },
    { label: 'Messages', icon: 'fa-solid fa-envelope', link: '/admin/messages' },
  ];

  ngOnInit() {
    // Mock admin notifications
    this.notifications = [
      { id: 1, message: 'New course registration from John Doe', isRead: false, createdAt: new Date() },
      { id: 2, message: 'New contact message received', isRead: false, createdAt: new Date(Date.now() - 3600000) },
      { id: 3, message: 'Job application pending review', isRead: true, createdAt: new Date(Date.now() - 86400000) }
    ];
    this.unreadCount = this.notifications.filter(n => !n.isRead).length;
  }

  toggleSidebar(): void {
    this.sidebarCollapsed.set(!this.sidebarCollapsed());
  }

  toggleMobileSidebar(): void {
    this.mobileSidebarOpen.set(!this.mobileSidebarOpen());
  }

  closeMobileSidebar(): void {
    this.mobileSidebarOpen.set(false);
  }

  logout(): void {
    this.auth.logout();
  }
}
