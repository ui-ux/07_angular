import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-change-detection',
  templateUrl: './change-detection-component.html',
  styleUrl: './change-detection-component.scss',
})
export class ChangeDetectionComponent {
  count = 0;
  mutableReference = { value: 0 };
  readonly signalCount = signal(0);

  increment(): void {
    this.count += 1;
  }

  mutateObjectInPlace(): void {
    this.mutableReference.value += 1;
  }

  replaceObjectReference(): void {
    this.mutableReference = { value: this.mutableReference.value + 1 };
  }

  incrementSignal(): void {
    this.signalCount.update((value) => value + 1);
  }
}
