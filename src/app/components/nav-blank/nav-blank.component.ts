import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { AuthServiceService } from '../../core/services/auth.service';

@Component({
  selector: 'app-nav-blank',
  standalone: true,
  imports: [CommonModule, RouterLinkActive, RouterLink],
  templateUrl: './nav-blank.component.html',
  styleUrl: './nav-blank.component.scss'
})
export class NavBlankComponent implements OnInit {
  readonly auth = inject(AuthServiceService);
  
  notifications: any[] = [];
  unreadCount = 0;

  ngOnInit() {
    if (this.auth.isLoggedIn()) {
      // Mock notifications for now, to be replaced by real API call
      this.notifications = [
        { id: 1, message: 'Welcome to UCCD platform!', isRead: false, createdAt: new Date() },
        { id: 2, message: 'Your profile is incomplete.', isRead: false, createdAt: new Date(Date.now() - 86400000) }
      ];
      this.unreadCount = this.notifications.filter(n => !n.isRead).length;
    }
  }
}
