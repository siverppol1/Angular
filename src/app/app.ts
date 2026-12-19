import { Component } from '@angular/core';
import { Header } from './header/header';
import { Catalogue } from './catalogue/catalogue';
import { Footer } from './footer/footer';
import { Tasks } from './tasks/tasks';

@Component({
  selector: 'app-root',
  imports: [Header, Catalogue, Tasks, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
