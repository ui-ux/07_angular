import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-on-push',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './on-push-component.html',
  styleUrl: './change-detection-component.scss',
})
export class OnPushComponent {
  private readonly changeDetector = inject(ChangeDetectorRef);

  readonly count = signal(0);
  externalCount = 0;

  increment(): void {
    this.count.update(value => value + 1);
  }

  scheduleExternalUpdate(): void {
    setTimeout(() => {
      this.externalCount += 1;
      this.changeDetector.markForCheck();
    }, 0);
  }
}
