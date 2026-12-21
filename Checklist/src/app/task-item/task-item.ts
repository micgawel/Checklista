import { Component, input, output } from '@angular/core';
import { Task } from '../../task-model';

@Component({
  imports: [],
  selector: 'app-task-item',
  styleUrl: './task-item.css',
  templateUrl: './task-item.html',
  standalone: true,
})
export class TaskItem {
  task = input.required<Task>();
  deleteClicked = output<void>();
}
