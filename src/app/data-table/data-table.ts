import { Component,signal,computed } from '@angular/core';

@Component({
  selector: 'app-data-table',
  imports: [],
  templateUrl: './data-table.html',
  styleUrl: './data-table.scss',
})
export class DataTableComponent {
tasks=signal<string[]>(["Data1","Data2","Data3"]);
count=computed(()=>this.tasks().length);

add(task :string){
  this.tasks.update((tasks)=>[...tasks,task]);
}


clear(){
  this.tasks.set([]);
}
}
