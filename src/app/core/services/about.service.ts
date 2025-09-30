import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IAbout } from '../../models/about.model';

@Injectable({
  providedIn: 'root'
})
export class AboutService {
  private apiUrl = 'http://localhost:3000/api/about';

  constructor(private http: HttpClient) {}

  // Get about data
  getAbout(): Observable<IAbout> {
    return this.http.get<IAbout>(this.apiUrl);
  }

  // Update about data
  updateAbout(data: IAbout): Observable<IAbout> {
    return this.http.put<IAbout>(this.apiUrl, data);
  }
}
