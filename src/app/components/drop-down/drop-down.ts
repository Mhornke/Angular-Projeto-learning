import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';



@Component({
  selector: 'app-drop-down',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './drop-down.html',
  styleUrl: './drop-down.css',
})
export class DropDown {
  isOpen = false

  toggle() {
    this.isOpen = !this.isOpen
  }


 
}
