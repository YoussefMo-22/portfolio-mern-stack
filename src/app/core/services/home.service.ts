// home.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IHome } from '../../models/home.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class HomeService {
  private apiUrl = 'http://localhost:3000/api/home';

  constructor(private http: HttpClient) {}

  getHome(): Observable<IHome> {
    return this.http.get<IHome>(this.apiUrl);
  }

  updateHome(formData: FormData): Observable<IHome> {
    return this.http.put<IHome>(this.apiUrl, formData);
  }
}
