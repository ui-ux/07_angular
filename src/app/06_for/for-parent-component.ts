import { Component, signal } from '@angular/core';
import { TESTS } from '../000_data-test/data-test';

interface ForItem {
  id: number;
  name: string;
}

@Component({
  selector: 'app-for-parent',
  templateUrl: './for-parent-component.html',
})
export class ForParentComponent {
  regularItems: ForItem[] = [...TESTS];
  readonly signalItems = signal<ForItem[]>([...TESTS]);

  addRegularItem(): void {
    this.regularItems = [...this.regularItems, this.createNewItem(this.regularItems)];
  }

  addSignalItem(): void {
    this.signalItems.update((items) => [...items, this.createNewItem(items)]);
  }

  private createNewItem(items: ForItem[]): ForItem {
    return {
      id: Math.max(0, ...items.map((item) => item.id)) + 1,
      name: 'New item',
    };
  }
}
