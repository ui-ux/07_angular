import { Component, inject } from '@angular/core';
import { ComponentCounterService } from './services/component-counter-service';
import { ExplicitCounterService } from './services/explicit-counter-service';
import { PlatformCounterService } from './services/platform-counter-service';
import { RootCounterService } from './services/root-counter-service';

@Component({
  selector: 'app-dependency-injection',
  templateUrl: './dependency-injection-component.html',
  styleUrl: './dependency-injection-component.scss',
  providers: [ComponentCounterService, ExplicitCounterService],
})
export class DependencyInjectionComponent {
  private readonly componentCounter = inject(ComponentCounterService);
  private readonly explicitCounter = inject(ExplicitCounterService);

  constructor(
    private readonly rootCounter: RootCounterService,
    private readonly platformCounter: PlatformCounterService,
  ) {}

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

  get platformCount(): number {
    return this.platformCounter.count;
  }

  get platformInstanceId(): number {
    return this.platformCounter.instanceId;
  }

  get explicitCount(): number {
    return this.explicitCounter.count;
  }

  get explicitInstanceId(): number {
    return this.explicitCounter.instanceId;
  }

  incrementRoot(): void {
    this.rootCounter.increment();
  }

  incrementComponent(): void {
    this.componentCounter.increment();
  }

  incrementPlatform(): void {
    this.platformCounter.increment();
  }

  incrementExplicit(): void {
    this.explicitCounter.increment();
  }
}
