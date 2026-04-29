import { Component, ChangeDetectionStrategy, inject, OnInit, signal } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';
import { range } from '../../utils/validators';

@Component({
  selector: 'app-student-manager',
  templateUrl: './student-manager.component.html',
  styleUrl: './student-manager.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule]
})
export class StudentManagerComponent implements OnInit {
  private studentService = inject(StudentService);

  students = signal<Student[]>([]);
  selectedStudent = signal<Student | null>(null);
  showForm = signal<boolean>(false);

  studentForm = new FormGroup({
    studentNumber: new FormControl<number | null>(null, [
      Validators.required,
      range(1, 99999)
    ]),
    firstName: new FormControl('', [
      Validators.required,
      Validators.maxLength(30)
    ]),
    lastName: new FormControl('', [
      Validators.required,
      Validators.maxLength(30)
    ]),
    classGrade: new FormControl<number | null>(null, [
      Validators.required,
      range(1, 12)
    ])
  });

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getAll().subscribe(students => {
      this.students.set(students);
    });
  }

  onAdd(): void {
    this.showForm.set(true);
    this.studentForm.reset();
    this.selectedStudent.set(null);
  }

  onCancel(): void {
    this.showForm.set(false);
    this.studentForm.reset();
    this.selectedStudent.set(null);
  }

  onSubmit(): void {
    if (this.studentForm.invalid) {
      return;
    }

    const student: Student = {
      studentNumber: this.studentForm.value.studentNumber!,
      firstName: this.studentForm.value.firstName!,
      lastName: this.studentForm.value.lastName!,
      classGrade: this.studentForm.value.classGrade!
    };

    const selected = this.selectedStudent();
    if (selected?.id) {
      this.studentService.update(selected.id, student).subscribe(() => {
        this.studentForm.reset();
        this.selectedStudent.set(null);
        this.showForm.set(false);
        this.loadStudents();
      });
    } else {
      this.studentService.create(student).subscribe(() => {
        this.studentForm.reset();
        this.showForm.set(false);
        this.loadStudents();
      });
    }
  }

  onEdit(student: Student): void {
    this.selectedStudent.set(student);
    this.showForm.set(true);
    this.studentForm.patchValue({
      studentNumber: student.studentNumber,
      firstName: student.firstName,
      lastName: student.lastName,
      classGrade: student.classGrade
    });
  }

  onDelete(student: Student): void {
    if (!student.id) {
      return;
    }

    this.studentService.delete(student.id).subscribe(() => {
      this.loadStudents();
    });
  }
}
