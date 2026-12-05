
import { Component, inject } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { Task } from '../../../models/task';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})

export class TaskForm {

  private location = inject(Location);
  private fb = inject(FormBuilder);

  // Create Reactive Form
  taskForm: FormGroup = this.fb.group({

    title: ['', Validators.required],
    description: [''],
    category: ['Work', Validators.required],
    priority: ['Medium', Validators.required],
    status: ['To Do', Validators.required],
    dueDate: ['', Validators.required],
    estimatedDuration: [
      1,
      [Validators.required, Validators.min(0.5)]
    ]
  });

  // Go back to previous page
  goBack() {
    this.location.back();
  }

  // Submit form
  onSubmit() {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const formValue = this.taskForm.getRawValue();

    const taskToSave: Task = {
      ...formValue,
      createdAt: new Date(),

      completedAt:
        formValue.status === 'Completed'
          ? new Date()
          : null
    };

    console.log('Task saved:', taskToSave);

    // Later: Save task using TaskService

    this.goBack();
  }

}
