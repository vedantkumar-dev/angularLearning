import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { describe } from 'node:test';

@Component({
  selector: 'app-creat-task-reactive',
  imports: [ReactiveFormsModule],
  templateUrl: './creat-task-reactive.html',
  styleUrl: './creat-task-reactive.css'
})
export class CreatTaskReactive {

  tasks: FormGroup = new FormGroup({
    title: new FormControl("", [Validators.required, Validators.minLength(5)]),
    description : new FormControl(),
    dueDate : new FormControl(),
    isChecked: new FormControl(false, [Validators.requiredTrue])
  });

  taskList: any[] = [];

  addTask(){
    this.taskList.push(this.tasks.value);
    this.clearTask();
  }

  clearTask(){
    this.tasks.reset();
  }
}
