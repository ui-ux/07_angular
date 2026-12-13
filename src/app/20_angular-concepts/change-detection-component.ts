import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-change-detection',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './change-detection-component.html',
  styleUrl: './change-detection-component.scss',
})
export class ChangeDetectionComponent {
  readonly count = signal(0);
  readonly mutableReference = signal({ value: 0 });

  incrementSignal(): void {
    this.count.update(value => value + 1);
  }

  mutateObjectInPlace(): void {
    setTimeout(() => {
      this.mutableReference().value += 1;
    }, 0);
  }

  replaceObjectReference(): void {
    this.mutableReference.update(value => ({ value: value.value + 1 }));
  }
}
