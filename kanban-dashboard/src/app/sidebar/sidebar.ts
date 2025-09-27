import { CommonModule, NgClass } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [NgClass, CommonModule, RouterLink, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  isLeftSidebarCollapsed = input.required<boolean>();
  changeIsLeftSidebarCollapsed = output<boolean>();
  items = [
    {
      routeLink: 'dashboard',
      icon: 'fal fa-database',
      label: 'Dashboard',
    },
    {
      routeLink: 'createtasktemplate',
      icon: 'fal fa-th-large',
      label: 'create-task using Template form',
    },
    {
      routeLink: 'createtaskreactive',
      icon: 'fal fa-th-large',
      label: 'create-task using Reactive form',
    },
    {
      routeLink: 'getRandomAdvice',
      icon: 'fal fa-th-large',
      label: 'GET API random Advice',
    }
  ];

  toggleCollapse(): void {
    this.changeIsLeftSidebarCollapsed.emit(!this.isLeftSidebarCollapsed());
  }

  closeSidenav(): void {
    this.changeIsLeftSidebarCollapsed.emit(true);
  }

}
