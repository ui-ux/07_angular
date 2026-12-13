import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { OnPushComponent } from './on-push-component';

describe('OnPushComponent', () => {
  let fixture: ComponentFixture<OnPushComponent>;
  let component: OnPushComponent;

  beforeEach(async () => {
    vi.useFakeTimers();
    await TestBed.configureTestingModule({
      imports: [OnPushComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(OnPushComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('updates signal state', () => {
    component.increment();

    expect(component.count()).toBe(1);
  });

  it('marks the component for check after an external async update', () => {
    component.scheduleExternalUpdate();
    vi.runAllTimers();

    expect(component.externalCount).toBe(1);
  });
});
