import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-board',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './board.html',
  styleUrl: './board.css'
})
export class Board {
  isLeftSidebarCollapsed = input.required<boolean>();
  screenWidth = input.required<number>();

  screenClass = computed(() => {
    const isLeftSidebarCollapsed = this.isLeftSidebarCollapsed();
    if(isLeftSidebarCollapsed){
      return '';
    }

    return this.screenWidth() >= 768 ? 'body-trimmed' : 'body-md-screen';
  })
}
