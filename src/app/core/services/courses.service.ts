import { environment } from './../environments/environment';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {

  private readonly _HttpClient = inject(HttpClient);

  getAllcources(): Observable<any> {
    return this._HttpClient.get(`${environment.baseUrl}/api/Courses`);
  }
 
  getCourseByID(id: string): Observable<any> {
    return this._HttpClient.get(`${environment.baseUrl}/api/Courses/${id}`);
  }

  getMyEnrollments(): Observable<any> {
    return this._HttpClient.get(`${environment.baseUrl}/api/StudentCourse/my-enrollments`);
  }
}
