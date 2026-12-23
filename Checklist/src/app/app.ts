import { Component, OnInit } from '@angular/core';
import { TaskItem } from './task-item/task-item';
import { TaskForm } from './task-form/task-form';
import { Task } from '../task-model';

@Component({
  imports: [TaskItem, TaskForm],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  Tasks: Task[] = [];

  ngOnInit() {
    this.Tasks = JSON.parse(localStorage.getItem('zadania') || '[]');
  }

  addTask(task: Task) {
    this.Tasks.push(task);
    this.save();
  }

  save() {
    localStorage.setItem('zadania', JSON.stringify(this.Tasks));
  }

  remove(index: number) {
    this.Tasks.splice(index, 1);
    this.save();
  }
}
