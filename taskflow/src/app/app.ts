import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { TaskList } from './task-list/task-list';
import { UserForm } from './user-form/user-form';
@Component({
  selector: 'app-root',
  imports: [Header, TaskList, UserForm],
 
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('taskflow'); 
  nomParent = signal('');
}

