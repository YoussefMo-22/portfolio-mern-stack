// projects.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IProject } from '../../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectsService {
  private apiUrl = 'http://localhost:3000/api/projects';

  constructor(private http: HttpClient) {}

  getAll(): Observable<IProject[]> {
    return this.http.get<IProject[]>(this.apiUrl);
  }

  create(project: FormData): Observable<IProject> {
    return this.http.post<IProject>(this.apiUrl, project);
  }

  update(id: string, project: FormData): Observable<IProject> {
    return this.http.put<IProject>(`${this.apiUrl}/${id}`, project);
  }

  delete(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
