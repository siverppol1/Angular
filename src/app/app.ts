import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { Tasks } from './tasks/tasks';
import { DataTableComponent } from './data-table/data-table';
import { Catalogue } from './catalogue/catalogue';

@Component({
  selector: 'app-root',
  imports: [Header, Tasks, DataTableComponent, Catalogue],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-header-app');
}
