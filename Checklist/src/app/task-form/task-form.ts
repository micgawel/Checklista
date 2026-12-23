import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../../task-model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  name = '';
  date = '';
  taskAdded = output<Task>();

  add() {
    if (this.name.trim() !== '') {
      this.taskAdded.emit({
        name: this.name,
        date: this.date,
      });
      this.name = '';
      this.date = '';
    }
  }
}
