import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ISkill } from '../../models/skill.model';

@Injectable({
  providedIn: 'root'
})
export class SkillsService {
  private apiUrl = 'http://localhost:3000/api/skills';

  constructor(private http: HttpClient) {}

  getSkills() {
    return this.http.get<ISkill[]>(this.apiUrl);
  }

  addSkill(skill: ISkill) {
    return this.http.post<ISkill>(this.apiUrl, skill);
  }

  updateSkill(id: string, skill: ISkill) {
    return this.http.put<ISkill>(`${this.apiUrl}/${id}`, skill);
  }

  deleteSkill(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

