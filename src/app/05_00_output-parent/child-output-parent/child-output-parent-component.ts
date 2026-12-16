import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'child-output-parent',
  templateUrl: './child-output-parent-component.html',
})
export class ChildOutputParentComponent {
  @Output() readonly newItemEvent = new EventEmitter<string>();

  sendNewItem(): void {
    this.newItemEvent.emit('test string');
  }
}
