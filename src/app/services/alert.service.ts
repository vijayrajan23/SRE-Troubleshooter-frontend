import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Alert } from '../models/alert.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  private apiUrl = `${environment.apiUrl}/alerts`;

  constructor(private http: HttpClient) {}

  getAlerts(): Observable<Alert[]> {
    return this.http.get<Alert[]>(this.apiUrl);
  }

  approve(id: number): Observable<any> {
    return this.http.post(`${environment.apiUrl}/approve/${id}`, {});
  }

  reject(id: number): Observable<any> {
    return this.http.post(`${environment.apiUrl}/reject/${id}`, {});
  }
}
