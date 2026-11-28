import { Component } from '@angular/core';
import { Header } from './header/header';
import { Catalogue } from './catalogue/catalogue';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, Catalogue, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
