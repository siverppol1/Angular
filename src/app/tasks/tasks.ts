import { Component } from '@angular/core';
import { Header } from '../header/header';
import { UpperCasePipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-tasks',
  imports: [UpperCasePipe, DatePipe],
  templateUrl: './tasks.html',
  styleUrl: './tasks.scss',
})
export class Tasks {
  tasks=[{
        id: 0,
        title: "T1",
        dueDate: "2025-11-13",
  },
  {
  id: 1,
  title: "T2",
  dueDate: "2025-11-14",
  }];

}
