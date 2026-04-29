import { Routes } from '@angular/router';
import { CourseManagerComponent } from './components/course-manager/course-manager.component';
import { StudentManagerComponent } from './components/student-manager/student-manager.component';
import { ExamManagerComponent } from './components/exam-manager/exam-manager.component';

export const routes: Routes = [
  { path: '', redirectTo: '/courses', pathMatch: 'full' },
  { path: 'courses', component: CourseManagerComponent },
  { path: 'students', component: StudentManagerComponent },
  { path: 'exams', component: ExamManagerComponent },
  { path: '**', redirectTo: '/courses' }
];
