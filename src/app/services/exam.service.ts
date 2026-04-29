import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Exam } from '../models/exam.model';

@Injectable({
  providedIn: 'root'
})
export class ExamService {
  private http = inject(HttpClient);
  private baseUrl = '/api/exams';

  getAll(): Observable<Exam[]> {
    return this.http.get<Exam[]>(this.baseUrl);
  }

  create(exam: Exam): Observable<Exam> {
    return this.http.post<Exam>(this.baseUrl, exam);
  }

  update(id: string, exam: Exam): Observable<Exam> {
    return this.http.patch<Exam>(`${this.baseUrl}/${id}`, exam);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
