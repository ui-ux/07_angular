import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  signal,
} from '@angular/core';
import { OnPushObjectChildComponent } from './on-push-object-child/on-push-object-child-component';

@Component({
  selector: 'app-on-push',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [OnPushObjectChildComponent],
  templateUrl: './on-push-component.html',
  styleUrl: './on-push-component.scss',
})
export class OnPushComponent {
  private readonly changeDetector = inject(ChangeDetectorRef);

  count = 0;
  readonly signalCount = signal(0);
  externalCount = 0;
  user: { name: string } = { name: 'John' };

  mutateUserInPlace(): void {
    this.user.name = 'Alex';
  }

  replaceUserObject(): void {
    this.user = { ...this.user, name: 'Alex' };
  }

  resetUser(): void {
    this.user = { name: 'John' };
  }

  increment(): void {
    this.count += 1;
  }

  incrementSignal(): void {
    this.signalCount.update((value) => value + 1);
  }

  scheduleExternalUpdate(): void {
    setTimeout(() => {
      this.externalCount += 1;
      this.changeDetector.markForCheck();
    }, 0);
  }
}
