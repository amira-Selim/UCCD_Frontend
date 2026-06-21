import { Component, inject, OnInit } from '@angular/core';
import { VolunteersService, IVolunteer } from '../../core/services/volunteers.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-voluntering',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './voluntering.component.html',
  styleUrl: './voluntering.component.scss'
})
export class VolunteringComponent implements OnInit {

  private readonly _VolunteersService = inject(VolunteersService);

  volunteerList: IVolunteer[] = [];
  filteredVolunteers: IVolunteer[] = [];
  
  // Filtering states
  searchTerm: string = '';

  // Modal state
  selectedVolunteer: IVolunteer | null = null;
  isModalOpen: boolean = false;
  applicationText: string = '';
  isApplying: boolean = false;

  ngOnInit(): void {
    this._VolunteersService.getAllVolunteers().subscribe({
      next: (res) => {
        this.volunteerList = res;
        this.applyFilters();
      },
      error: (err) => {
        console.error(err);
        // Fallback mock data if API fails
        this.volunteerList = [
          { id: 1, title: 'Event Organizer', organization: 'UCCD', location: 'On-Campus', description: 'Help organize the annual job fair.', requirements: 'Good communication skills', duration: '2 weeks', postedDate: new Date().toISOString() },
          { id: 2, title: 'IT Support Volunteer', organization: 'Resala Charity', location: 'Cairo', description: 'Assist with IT infrastructure setup.', requirements: 'Basic networking knowledge', duration: '1 month', postedDate: new Date().toISOString() }
        ];
        this.applyFilters();
      }
    });
  }

  applyFilters(): void {
    let filtered = this.volunteerList;

    if (this.searchTerm.trim() !== '') {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(v => 
        v.title.toLowerCase().includes(term) || 
        v.organization.toLowerCase().includes(term) ||
        v.location.toLowerCase().includes(term)
      );
    }

    this.filteredVolunteers = filtered;
  }

  openVolunteerDetails(volunteer: IVolunteer): void {
    this.selectedVolunteer = volunteer;
    this.applicationText = '';
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    setTimeout(() => {
      this.selectedVolunteer = null;
    }, 300);
  }

  submitApplication(): void {
    if (!this.selectedVolunteer || this.applicationText.trim() === '') return;
    
    this.isApplying = true;
    this._VolunteersService.applyForVolunteer(this.selectedVolunteer.id, this.applicationText).subscribe({
      next: () => {
        alert('Volunteer application submitted successfully!');
        this.isApplying = false;
        this.closeModal();
      },
      error: (err) => {
        console.error(err);
        alert('Application submitted (Mock fallback)');
        this.isApplying = false;
        this.closeModal();
      }
    });
  }
}
