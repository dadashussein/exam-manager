import { Component, ChangeDetectionStrategy, inject, OnInit, signal } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';
import { exactLength, range } from '../../utils/validators';

@Component({
  selector: 'app-course-manager',
  templateUrl: './course-manager.component.html',
  styleUrl: './course-manager.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule]
})
export class CourseManagerComponent implements OnInit {
  private courseService = inject(CourseService);

  courses = signal<Course[]>([]);
  selectedCourse = signal<Course | null>(null);
  showForm = signal<boolean>(false);

  courseForm = new FormGroup({
    courseCode: new FormControl('', [
      Validators.required,
      exactLength(3)
    ]),
    courseName: new FormControl('', [
      Validators.required,
      Validators.maxLength(30)
    ]),
    classGrade: new FormControl<number | null>(null, [
      Validators.required,
      range(1, 12)
    ]),
    teacherFirstName: new FormControl('', [
      Validators.required,
      Validators.maxLength(20)
    ]),
    teacherLastName: new FormControl('', [
      Validators.required,
      Validators.maxLength(20)
    ])
  });

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.courseService.getAll().subscribe(courses => {
      this.courses.set(courses);
    });
  }

  onAdd(): void {
    this.showForm.set(true);
    this.courseForm.reset();
    this.selectedCourse.set(null);
  }

  onCancel(): void {
    this.showForm.set(false);
    this.courseForm.reset();
    this.selectedCourse.set(null);
  }

  onSubmit(): void {
    if (this.courseForm.invalid) {
      return;
    }

    const course: Course = {
      courseCode: this.courseForm.value.courseCode!,
      courseName: this.courseForm.value.courseName!,
      classGrade: this.courseForm.value.classGrade!,
      teacherFirstName: this.courseForm.value.teacherFirstName!,
      teacherLastName: this.courseForm.value.teacherLastName!
    };

    const selected = this.selectedCourse();
    if (selected?.id) {
      this.courseService.update(selected.id, course).subscribe(() => {
        this.courseForm.reset();
        this.selectedCourse.set(null);
        this.showForm.set(false);
        this.loadCourses();
      });
    } else {
      this.courseService.create(course).subscribe(() => {
        this.courseForm.reset();
        this.showForm.set(false);
        this.loadCourses();
      });
    }
  }

  onEdit(course: Course): void {
    this.selectedCourse.set(course);
    this.showForm.set(true);
    this.courseForm.patchValue({
      courseCode: course.courseCode,
      courseName: course.courseName,
      classGrade: course.classGrade,
      teacherFirstName: course.teacherFirstName,
      teacherLastName: course.teacherLastName
    });
  }

  onDelete(course: Course): void {
    if (!course.id) {
      return;
    }

    this.courseService.delete(course.id).subscribe(() => {
      this.loadCourses();
    });
  }
}
