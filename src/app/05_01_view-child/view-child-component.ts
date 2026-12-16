import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-view-child',
  templateUrl: './view-child-component.html',
})
export class ViewChildComponent {
  @ViewChild('myElement') myElement!: ElementRef<HTMLElement>;

  changeText(): void {
    this.myElement.nativeElement.textContent = 'New Text';
  }
}
