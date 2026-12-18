import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ReactiveChangeStreamsComponent } from './reactive-change-streams-component';

describe('ReactiveChangeStreamsComponent', () => {
  let component: ReactiveChangeStreamsComponent;
  let fixture: ComponentFixture<ReactiveChangeStreamsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveChangeStreamsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ReactiveChangeStreamsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('records value and status changes', () => {
    component.name.setValue('Ada');

    expect(component.valueChanges[0]).toBe('Ada');
    expect(component.statusChanges[0]).toBe('VALID');

    component.name.setValue('A');

    expect(component.valueChanges[0]).toBe('A');
    expect(component.statusChanges[0]).toBe('INVALID');
  });

  it('resets the control and clears the observed histories', () => {
    component.name.setValue('Ada');
    component.reset();

    expect(component.name.value).toBeNull();
    expect(component.valueChanges).toEqual([]);
    expect(component.statusChanges).toEqual([]);
  });
});
