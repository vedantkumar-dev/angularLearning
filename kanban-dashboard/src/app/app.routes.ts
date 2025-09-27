import { Routes } from '@angular/router';
import { Createtask } from './createtask/createtask';
import { Card } from './card/card';
import { CreatTaskReactive } from './creat-task-reactive/creat-task-reactive';
import { GetQuote } from './get-quote/get-quote';

export const routes: Routes = [
    {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
    {path: 'dashboard', component: Card},
    {path: 'createtasktemplate', component: Createtask},
    {path: 'createtaskreactive', component: CreatTaskReactive},
    {path: 'getRandomAdvice', component:GetQuote}
];
