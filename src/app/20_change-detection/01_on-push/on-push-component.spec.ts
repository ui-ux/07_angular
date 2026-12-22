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
    component.incrementSignal();

    expect(component.signalCount()).toBe(1);
  });

  it('updates regular state from an event', () => {
    component.increment();

    expect(component.count).toBe(1);
  });

  it('mutates the object without changing its reference', () => {
    const original = component.user;

    component.mutateUserInPlace();

    expect(component.user).toBe(original);
    expect(component.user.name).toBe('Alex');
  });

  it('replaces the object with a new reference', () => {
    const original = component.user;

    component.replaceUserObject();

    expect(component.user).not.toBe(original);
    expect(component.user.name).toBe('Alex');
  });

  it('marks the component for check after an external async update', () => {
    component.scheduleExternalUpdate();
    vi.runAllTimers();

    expect(component.externalCount).toBe(1);
  });
});
