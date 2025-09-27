import { CommonModule, JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-createtask',
  imports: [FormsModule, CommonModule, JsonPipe],
  templateUrl: './createtask.html',
  styleUrl: './createtask.css'
})
export class Createtask {
  tasks:any = {
    title: '',
    description: '',
    dueDate: '',
    isChecked: false
  }

  taskList: any[] = [];

  addData(){
    //used Object.assign({}, this.tasks) because we are using ngModel and change in one record will reflect all records.
    this.taskList.push(Object.assign({}, this.tasks));
    this.resetForm();
  }

  resetForm() {
  this.tasks = {
    title: '',
    description: '',
    dueDate: '',
    isChecked: false
  };
}
}
