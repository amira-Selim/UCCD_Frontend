import { Component, OnInit, Inject, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ShowProfileService } from '../../core/services/showprofile.service';
import { CoursesService } from '../../core/services/courses.service';
import { JobsService } from '../../core/services/jobs.service';
import { VolunteersService } from '../../core/services/volunteers.service';
import { WishListService } from '../../core/services/wishlist.service';
import { IstudentProfile } from '../../core/interfaces/istudentprofile';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './student-profile.component.html',
  styleUrl: './student-profile.component.scss'
})
export class StudentProfileComponent implements OnInit {
  profileForm!: FormGroup;
  studentData: IstudentProfile | null = null;
  isLoading = true;
  
  activeTab: 'profile' | 'courses' | 'jobs' | 'volunteers' | 'wishlist' = 'profile';

  enrolledCourses: any[] = [];
  jobApplications: any[] = [];
  volunteerWork: any[] = [];
  wishlist: any[] = [];

  private readonly coursesService = inject(CoursesService);
  private readonly jobsService = inject(JobsService);
  private readonly volunteersService = inject(VolunteersService);
  private readonly wishlistService = inject(WishListService);

  constructor(
    private fb: FormBuilder, 
    private showProfileService: ShowProfileService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadProfile();
      this.loadEnrolledCourses();
      this.loadJobApplications();
      this.loadVolunteerApplications();
      this.loadWishlist();
    } else {
      this.isLoading = false;
    }
  }

  loadProfile() {
    this.showProfileService.getStudentDetails().subscribe({
      next: (res) => {
        this.studentData = res.data;
        this.initForm();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching data', err);
        this.initForm(); // Initialize even on error for display
        this.isLoading = false;
      }
    });
  }

  loadEnrolledCourses() {
    this.coursesService.getMyEnrollments().subscribe({
      next: (res) => {
        this.enrolledCourses = res.data || [];
      },
      error: (err) => console.error('Error fetching enrolled courses', err)
    });
  }

  loadJobApplications() {
    this.jobsService.getMyApplications().subscribe({
      next: (res) => {
        this.jobApplications = res.data || [];
      },
      error: (err) => console.error('Error fetching job applications', err)
    });
  }

  loadVolunteerApplications() {
    this.volunteersService.getMyApplications().subscribe({
      next: (res) => {
        this.volunteerWork = res.data || [];
      },
      error: (err) => console.error('Error fetching volunteer applications', err)
    });
  }

  loadWishlist() {
    this.wishlistService.userWishlist().subscribe({
      next: (res) => {
        this.wishlist = res.data || [];
      },
      error: (err) => console.error('Error fetching wishlist', err)
    });
  }

  initForm() {
    this.profileForm = this.fb.group({
      fullName: [this.studentData?.fullName || ''],
      phone: [this.studentData?.phone || ''],
      education: [this.studentData?.education || ''],
      skills: [this.studentData?.skills || ''],
      interests: [this.studentData?.interests || ''],
      careerGoal: [this.studentData?.careerGoal || '']
    });
  }

  onSubmit() {
    if (this.profileForm.valid) {
      this.showProfileService.updateStudentInfo(this.profileForm.value).subscribe({
        next: () => alert('Profile updated successfully!'),
        error: (err) => console.error('Update failed', err)
      });
    }
  }

  setTab(tab: 'profile' | 'courses' | 'jobs' | 'volunteers' | 'wishlist') {
    this.activeTab = tab;
  }
}