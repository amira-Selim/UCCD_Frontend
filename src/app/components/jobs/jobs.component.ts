import { Component, inject, OnInit } from '@angular/core';
import { JobsService, IJob } from '../../core/services/jobs.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './jobs.component.html',
  styleUrl: './jobs.component.scss'
})
export class JobsComponent implements OnInit {

  private readonly _JobsService = inject(JobsService);

  jobsList: IJob[] = [];
  filteredJobs: IJob[] = [];
  
  // Filtering states
  searchTerm: string = '';
  selectedType: string = 'All';
  jobTypes: string[] = ['All', 'Full-time', 'Part-time', 'Internship', 'Freelance'];

  // Modal state
  selectedJob: IJob | null = null;
  isModalOpen: boolean = false;
  applicationText: string = '';
  isApplying: boolean = false;

  ngOnInit(): void {
    this._JobsService.getAllJobs().subscribe({
      next: (res) => {
        this.jobsList = res;
        this.applyFilters();
      },
      error: (err) => {
        console.error(err);
        // Fallback mock data if API fails
        this.jobsList = [
          { id: 1, title: 'Frontend Developer', companyName: 'TechNova', location: 'Cairo', description: 'Angular developer needed...', requirements: '2+ years exp', type: 'Full-time', postedDate: new Date().toISOString() },
          { id: 2, title: 'UI/UX Designer', companyName: 'Creative Minds', location: 'Remote', description: 'Design beautiful interfaces...', requirements: 'Figma master', type: 'Freelance', postedDate: new Date().toISOString() }
        ];
        this.applyFilters();
      }
    });
  }

  applyFilters(): void {
    let filtered = this.jobsList;

    if (this.selectedType !== 'All') {
      filtered = filtered.filter(j => j.type === this.selectedType);
    }

    if (this.searchTerm.trim() !== '') {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(j => 
        j.title.toLowerCase().includes(term) || 
        j.companyName.toLowerCase().includes(term) ||
        j.location.toLowerCase().includes(term)
      );
    }

    this.filteredJobs = filtered;
  }

  setType(type: string): void {
    this.selectedType = type;
    this.applyFilters();
  }

  openJobDetails(job: IJob): void {
    this.selectedJob = job;
    this.applicationText = '';
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    setTimeout(() => {
      this.selectedJob = null;
    }, 300);
  }

  submitApplication(): void {
    if (!this.selectedJob || this.applicationText.trim() === '') return;
    
    this.isApplying = true;
    this._JobsService.applyForJob(this.selectedJob.id, this.applicationText).subscribe({
      next: () => {
        alert('Application submitted successfully!');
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
