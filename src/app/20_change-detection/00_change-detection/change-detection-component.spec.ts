import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ChangeDetectionComponent } from './change-detection-component';

describe('ChangeDetectionComponent', () => {
  let fixture: ComponentFixture<ChangeDetectionComponent>;
  let component: ChangeDetectionComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChangeDetectionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChangeDetectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('updates signal state', () => {
    component.incrementSignal();
    fixture.detectChanges();

    expect(component.signalCount()).toBe(1);
  });

  it('updates regular state', () => {
    component.increment();

    expect(component.count).toBe(1);
  });

  it('replaces the object reference', () => {
    const original = component.mutableReference;
    component.replaceObjectReference();

    expect(component.mutableReference).not.toBe(original);
    expect(component.mutableReference.value).toBe(1);
  });
});
