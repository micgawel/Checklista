import { Component, output } from '@angular/core';
import { Task } from '../../task-model';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-task-form',
  styleUrl: './task-form.css',
  templateUrl: './task-form.html',
})
export class TaskForm {
  taskAdded = output<Task>();

  addTask() {
    if (this.name.trim() != '') {
      this.Tasks.push({
        name: this.name,
        date: this.date,
      });
    }
    this.name = '';
    this.date = '';
  }
}
