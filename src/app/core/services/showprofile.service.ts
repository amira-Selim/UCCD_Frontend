import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IstudentProfile } from '../interfaces/istudentprofile';

@Injectable({ providedIn: 'root' })
export class ShowProfileService {
  private apiUrl = 'YOUR_API_BASE_URL'; 

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('studentToken');
    return new HttpHeaders({ 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}` 
    });
  }

  getStudentDetails(): Observable<{ success: boolean; data: IstudentProfile }> {
    return this.http.get<{ success: boolean; data: IstudentProfile }>(`${this.apiUrl}/student/details`, { headers: this.getHeaders() });
  }

  updateStudentInfo(data: Partial<IstudentProfile>): Observable<any> {
    return this.http.put(`${this.apiUrl}/student/update`, data, { headers: this.getHeaders() });
  }
}