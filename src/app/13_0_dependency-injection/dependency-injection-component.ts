import { Component, inject } from '@angular/core';
import { ComponentCounterService } from './services/component-counter-service';
import { RootCounterService } from './services/root-counter-service';

@Component({
  selector: 'app-dependency-injection',
  templateUrl: './dependency-injection-component.html',
  styleUrl: './dependency-injection-component.scss',
  providers: [ComponentCounterService],
})
export class DependencyInjectionComponent {
  private readonly componentCounter = inject(ComponentCounterService);

  constructor(private readonly rootCounter: RootCounterService) {}

  get rootCount(): number {
    return this.rootCounter.count;
  }

  get componentCount(): number {
    return this.componentCounter.count;
  }

  get rootInstanceId(): number {
    return this.rootCounter.instanceId;
  }

  get componentInstanceId(): number {
    return this.componentCounter.instanceId;
  }

  incrementRoot(): void {
    this.rootCounter.increment();
  }

  incrementComponent(): void {
    this.componentCounter.increment();
  }
}
