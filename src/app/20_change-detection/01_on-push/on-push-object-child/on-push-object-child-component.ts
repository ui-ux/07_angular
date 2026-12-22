import { ChangeDetectionStrategy, Component, DoCheck, input } from '@angular/core';

@Component({
  selector: 'app-on-push-object-child',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './on-push-object-child-component.html',
  styleUrl: './on-push-object-child-component.scss',
})
export class OnPushObjectChildComponent implements DoCheck {
  readonly user = input.required<{ name: string }>();
  checks = 0;

  ngDoCheck(): void {
    this.checks += 1;
  }
}
