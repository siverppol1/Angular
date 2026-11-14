import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { Tasks } from './tasks/tasks';

@Component({
  selector: 'app-root',
  imports: [Header,Tasks],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-header-app');
}
