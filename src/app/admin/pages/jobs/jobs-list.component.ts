import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JobsAdminService } from '../../../core/services/admin/jobs-admin.service';
import { IJobApplication, IJobOpportunity } from '../../../core/interfaces/job.model';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { TableColumn } from '../../../shared/components/data-table/table-column.model';
import { NotificationService } from '../../../core/services/notification.service';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-jobs-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DataTableComponent, LoadingSpinnerComponent, EmptyStateComponent],
  templateUrl: './jobs-list.component.html',
  styleUrl: './jobs-list.component.scss'
})
export class JobsListComponent implements OnInit {
  private readonly jobsService = inject(JobsAdminService);
  private readonly notify = inject(NotificationService);
  private readonly fb = inject(FormBuilder);

  jobs = signal<IJobOpportunity[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  saving = signal(false);

  showForm = signal(false);

  showApplications = signal(false);
  applications = signal<IJobApplication[]>([]);
  applicationsLoading = signal(false);
  selectedJob = signal<IJobOpportunity | null>(null);

  columns: TableColumn[] = [
    { key: 'id', label: 'ID', sortable: true, width: '60px' },
    { key: 'title', label: 'Title', sortable: true },
    { key: 'companyName', label: 'Company', sortable: true },
    { key: 'location', label: 'Location', sortable: true },
    { key: 'targetFaculty', label: 'Target Faculty', sortable: true },
    { key: 'isApproved', label: 'Approved', sortable: true, type: 'boolean' },
    { key: 'totalApplicants', label: 'Applicants', sortable: true, width: '100px' },
    { key: 'deadline', label: 'Deadline', sortable: true, type: 'date' },
  ];

  jobForm = this.fb.group({
    title: ['', [Validators.required]],
    companyName: ['', [Validators.required]],
    companyEmail: ['', [Validators.required, Validators.email]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    requirements: ['', [Validators.required]],
    location: ['', [Validators.required]],
    salaryRange: [null as number | null],
    targetFaculty: ['', [Validators.required]],
    deadline: ['', [Validators.required]],
  });

  ngOnInit(): void {
    this.loadJobs();
  }

  loadJobs(): void {
    this.loading.set(true);
    this.error.set(null);
    this.jobsService.getAllForAdmin().subscribe({
      next: (res) => {
        this.jobs.set(res.data ?? []);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load job opportunities.');
        this.loading.set(false);
        this.notify.error('Failed to load job opportunities.');
      }
    });
  }

  openCreateForm(): void {
    this.jobForm.reset();
    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
  }

  submitForm(): void {
    if (this.jobForm.invalid) {
      this.jobForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    const value = this.jobForm.getRawValue();

    this.jobsService.create({
      title: value.title!,
      companyName: value.companyName!,
      companyEmail: value.companyEmail!,
      description: value.description!,
      requirements: value.requirements!,
      location: value.location!,
      salaryRange: value.salaryRange ? Number(value.salaryRange) : null,
      targetFaculty: value.targetFaculty!,
      deadline: value.deadline ? new Date(value.deadline as string).toISOString() : null,
    }).subscribe({
      next: () => {
        this.notify.success('Job opportunity created successfully.');
        this.saving.set(false);
        this.closeForm();
        this.loadJobs();
      },
      error: (err) => {
        this.saving.set(false);
        this.notify.error(err?.error?.message || 'Failed to create job opportunity.');
      }
    });
  }

  viewApplications(job: IJobOpportunity): void {
    this.selectedJob.set(job);
    this.showApplications.set(true);
    this.applicationsLoading.set(true);
    this.jobsService.getApplications(job.id).subscribe({
      next: (res) => {
        this.applications.set(res.data ?? []);
        this.applicationsLoading.set(false);
      },
      error: () => {
        this.applications.set([]);
        this.applicationsLoading.set(false);
        this.notify.error('Failed to load applicants for this job.');
      }
    });
  }

  closeApplications(): void {
    this.showApplications.set(false);
    this.selectedJob.set(null);
    this.applications.set([]);
  }

  isInvalid(controlName: string): boolean {
    const control = this.jobForm.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }
}
