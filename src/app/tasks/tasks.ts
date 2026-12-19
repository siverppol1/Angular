import { Component, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tasks',
  imports: [FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.scss',
})
export class Tasks {
  email = signal('');
  nom = model('');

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
