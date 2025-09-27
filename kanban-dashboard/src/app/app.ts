import { Component, HostListener, signal } from '@angular/core';
import { Sidebar } from './sidebar/sidebar';
import { Board } from './board/board';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar, Board],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('kanban-dashboard');
  isLeftSidebarCollapsed = signal<boolean>(false);

  screenWidth = signal<number>(1000);

  @HostListener('window:resize')
  onResize(){
    this.screenWidth.set(window.innerWidth);
    if(this.screenWidth() < 768){
      this.isLeftSidebarCollapsed.set(true);
    }
  }

  changeIsLeftSidebarCollapsed(isLeftSidebarCollapsed: boolean): void {
    this.isLeftSidebarCollapsed.set(isLeftSidebarCollapsed);
  }
}
