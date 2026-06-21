import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface IVolunteer {
  id: number;
  title: string;
  organization: string;
  location: string;
  description: string;
  requirements: string;
  duration: string;
  postedDate: string;
}

@Injectable({
  providedIn: 'root'
})
export class VolunteersService {
  private readonly _HttpClient = inject(HttpClient);

  getAllVolunteers(): Observable<IVolunteer[]> {
    return this._HttpClient.get<IVolunteer[]>(`${environment.baseUrl}/api/Volunteers/opportunities`);
  }

  applyForVolunteer(volunteerId: number, applicationText: string): Observable<any> {
    return this._HttpClient.post(`${environment.baseUrl}/api/Volunteers/opportunities/${volunteerId}/apply`, { applicationText });
  }

  getMyApplications(): Observable<any> {
    return this._HttpClient.get(`${environment.baseUrl}/api/Volunteers/my-applications`);
  }
}
