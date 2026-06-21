import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface IJob {
  id: number;
  title: string;
  companyName: string;
  location: string;
  description: string;
  requirements: string;
  type: string;
  salary?: string;
  postedDate: string;
}

@Injectable({
  providedIn: 'root'
})
export class JobsService {
  private readonly _HttpClient = inject(HttpClient);

  getAllJobs(): Observable<IJob[]> {
    return this._HttpClient.get<IJob[]>(`${environment.baseUrl}/api/Jobs`);
  }

  applyForJob(jobId: number, coverLetter: string): Observable<any> {
    return this._HttpClient.post(`${environment.baseUrl}/api/Jobs/apply/${jobId}`, { coverLetter });
  }

  getMyApplications(): Observable<any> {
    return this._HttpClient.get(`${environment.baseUrl}/api/Jobs/my-applications`);
  }
}
