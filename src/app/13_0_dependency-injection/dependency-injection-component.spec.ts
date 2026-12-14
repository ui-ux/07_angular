import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { DependencyInjectionComponent } from './dependency-injection-component';
import { ExplicitCounterService } from './services/explicit-counter-service';
import { PlatformCounterService } from './services/platform-counter-service';
import { RootCounterService } from './services/root-counter-service';

describe('DependencyInjectionComponent', () => {
  let fixture: ComponentFixture<DependencyInjectionComponent>;
  let component: DependencyInjectionComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DependencyInjectionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DependencyInjectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('injects the root service and updates its count', () => {
    const rootService = TestBed.inject(RootCounterService);

    expect(component.rootInstanceId).toBe(rootService.instanceId);
    component.incrementRoot();
    expect(component.rootCount).toBe(rootService.count);
  });

  it('uses a component-local service for the component counter', () => {
    component.incrementComponent();

    expect(component.componentCount).toBe(1);
    expect(component.componentInstanceId).toBeGreaterThan(0);
  });

  it('injects a platform-scoped service', () => {
    const platformService = TestBed.inject(PlatformCounterService);

    expect(component.platformInstanceId).toBe(platformService.instanceId);
    component.incrementPlatform();
    expect(component.platformCount).toBe(platformService.count);
  });

  it('uses an explicitly provided service without providedIn', () => {
    const explicitService = fixture.debugElement.injector.get(ExplicitCounterService);

    expect(component.explicitInstanceId).toBe(explicitService.instanceId);
    component.incrementExplicit();
    expect(component.explicitCount).toBe(explicitService.count);
  });
});
