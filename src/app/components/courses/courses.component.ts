import { Component, inject, OnInit } from '@angular/core';
import { CoursesService } from '../../core/services/courses.service';
import { WishListService } from '../../core/services/wishlist.service';
import { Icources } from '../../core/interfaces/icources';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.scss'
})
export class CoursesComponent implements OnInit {

  private readonly _CoursesServiceh = inject(CoursesService);
  private readonly _WishlistService = inject(WishListService);

  coursesList: Icources[] = [];
  filteredCourses: Icources[] = [];
  
  // Filtering states
  searchTerm: string = '';
  selectedCategory: string = 'All';
  categories: string[] = ['All', 'Training', 'Advising', 'Technical', 'Soft Skills']; // Mock categories for UI

  // Modal state
  selectedCourse: Icources | null = null;
  isModalOpen: boolean = false;

  ngOnInit(): void {
    this._CoursesServiceh.getAllcources().subscribe({
      next: (res) => {
        this.coursesList = res;
        this.applyFilters();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  applyFilters(): void {
    let filtered = this.coursesList;

    if (this.selectedCategory !== 'All') {
      filtered = filtered.filter(c => c.type === this.selectedCategory);
    }

    if (this.searchTerm.trim() !== '') {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(c => 
        c.name.toLowerCase().includes(term) || 
        (c.type && c.type.toLowerCase().includes(term))
      );
    }

    this.filteredCourses = filtered;
  }

  setCategory(cat: string): void {
    this.selectedCategory = cat;
    this.applyFilters();
  }

  addToWishlist(id: any, event?: Event): void {
    if (event) {
      event.stopPropagation(); // Prevent modal from opening if clicked on card
    }
    this._WishlistService.addToWishlist(id).subscribe({
      next: (res) => {
        console.log(res);
        // show success toast or toggle icon here
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  enrollCourse(id: any, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    alert(`Enrolled in course ID: ${id}`);
    // Will integrate with StudentCourseService later
  }

  openCourseDetails(course: Icources): void {
    this.selectedCourse = course;
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    setTimeout(() => {
      this.selectedCourse = null;
    }, 300); // Wait for transition
  }
}
