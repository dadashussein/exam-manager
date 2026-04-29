import { Component, ChangeDetectionStrategy, inject, OnInit, signal } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { ExamService } from '../../services/exam.service';
import { CourseService } from '../../services/course.service';
import { StudentService } from '../../services/student.service';
import { Exam } from '../../models/exam.model';
import { Course } from '../../models/course.model';
import { Student } from '../../models/student.model';
import { range, validDate } from '../../utils/validators';

@Component({
  selector: 'app-exam-manager',
  templateUrl: './exam-manager.component.html',
  styleUrl: './exam-manager.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule]
})
export class ExamManagerComponent implements OnInit {
  private examService = inject(ExamService);
  private courseService = inject(CourseService);
  private studentService = inject(StudentService);

  exams = signal<Exam[]>([]);
  courses = signal<Course[]>([]);
  students = signal<Student[]>([]);
  selectedExam = signal<Exam | null>(null);
  serverError = signal<string | null>(null);
  showForm = signal<boolean>(false);

  examForm = new FormGroup({
    courseCode: new FormControl('', [
      Validators.required
    ]),
    studentNumber: new FormControl<number | null>(null, [
      Validators.required
    ]),
    examDate: new FormControl('', [
      Validators.required,
      validDate()
    ]),
    grade: new FormControl<number | null>(null, [
      Validators.required,
      range(0, 9)
    ])
  });

  ngOnInit(): void {
    this.loadExams();
    this.loadCourses();
    this.loadStudents();
  }

  loadExams(): void {
    this.examService.getAll().subscribe(exams => {
      this.exams.set(exams);
    });
  }

  loadCourses(): void {
    this.courseService.getAll().subscribe(courses => {
      this.courses.set(courses);
    });
  }

  loadStudents(): void {
    this.studentService.getAll().subscribe(students => {
      this.students.set(students);
    });
  }

  onAdd(): void {
    this.showForm.set(true);
    this.examForm.reset();
    this.selectedExam.set(null);
    this.serverError.set(null);
  }

  onCancel(): void {
    this.showForm.set(false);
    this.examForm.reset();
    this.selectedExam.set(null);
    this.serverError.set(null);
  }

  onSubmit(): void {
    if (this.examForm.invalid) {
      return;
    }

    this.serverError.set(null);

    const exam: Exam = {
      courseCode: this.examForm.value.courseCode!,
      studentNumber: this.examForm.value.studentNumber!,
      examDate: this.examForm.value.examDate!,
      grade: this.examForm.value.grade!
    };

    const selected = this.selectedExam();
    if (selected?.id) {
      this.examService.update(selected.id, exam).subscribe({
        next: () => {
          this.examForm.reset();
          this.selectedExam.set(null);
          this.showForm.set(false);
          this.loadExams();
        },
        error: (error) => {
          if (error.status === 400) {
            this.serverError.set(error.error?.message);
          }
        }
      });
    } else {
      this.examService.create(exam).subscribe({
        next: () => {
          this.examForm.reset();
          this.showForm.set(false);
          this.loadExams();
        },
        error: (error) => {
          if (error.status === 400) {
            this.serverError.set(error.error?.message);
          }
        }
      });
    }
  }

  onEdit(exam: Exam): void {
    this.selectedExam.set(exam);
    this.serverError.set(null);
    this.showForm.set(true);
    this.examForm.patchValue({
      courseCode: exam.courseCode,
      studentNumber: exam.studentNumber,
      examDate: exam.examDate,
      grade: exam.grade
    });
  }

  onDelete(exam: Exam): void {
    if (!exam.id) {
      return;
    }

    this.examService.delete(exam.id).subscribe(() => {
      this.loadExams();
    });
  }

  getCourseName(courseCode: string): string {
    const course = this.courses().find(c => c.courseCode === courseCode);
    return course ? course.courseName : '';
  }

  getStudentName(studentNumber: number): string {
    console.log(this.students());
    
    const students = this.students();
    const student = students.find(s => Number(s.studentNumber) === Number(studentNumber));
    return student ? `${student.firstName} ${student.lastName}` : '';
  }
}
