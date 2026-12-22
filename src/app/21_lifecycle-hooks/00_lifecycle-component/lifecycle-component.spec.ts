import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { LifecycleComponent } from './lifecycle-component';

describe('LifecycleComponent', () => {
  let fixture: ComponentFixture<LifecycleComponent>;
  let component: LifecycleComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LifecycleComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LifecycleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('runs initialization and view lifecycle hooks', () => {
    expect(component.logs()).toContain('ngOnInit');
    expect(component.logs()).toContain('ngAfterContentInit');
    expect(component.logs()).toContain('ngAfterViewInit: view=ready');
  });

  it('runs ngOnChanges after an input change', () => {
    fixture.componentRef.setInput('name', 'Signals');
    fixture.detectChanges();

    expect(component.logs().some(log => log.startsWith('ngOnChanges'))).toBe(true);
  });

  it('updates stream value and emit count', () => {
    component.emitStreamValue();

    expect(component.streamValue()).toBe('value');
    expect(component.streamEmitCount()).toBe(1);
  });

  it('records afterNextRender callback status', () => {
    fixture.detectChanges();

    expect(component.nextRenderStatus()).toBe('completed');
  });

  it('cleans up stream subscriptions and DestroyRef callbacks', () => {
    component.emitStreamValue();
    expect(component.logs()).toContain('stream: value');

    fixture.destroy();
    expect(component.logs()).toContain('ngOnDestroy');
    expect(component.logs()).toContain('DestroyRef.onDestroy callback');

    component.emitStreamValue();
    expect(component.logs().filter(log => log === 'stream: value')).toHaveLength(1);
  });
});
