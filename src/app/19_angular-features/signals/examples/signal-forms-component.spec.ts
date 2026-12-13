import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { SignalFormsComponent } from './signal-forms-component';

describe('SignalFormsComponent', () => {
  let fixture: ComponentFixture<SignalFormsComponent>;
  let component: SignalFormsComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalFormsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SignalFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('creates a signal form with required validation', () => {
    expect(component.registrationForm().valid()).toBe(false);
    expect(component.registrationForm.email().invalid()).toBe(true);
  });

  it('synchronizes model values and submits a valid form', () => {
    component.registrationForm.email().value.set('test@example.com');
    component.registrationForm.password().value.set('secret');

    expect(component.model().email).toBe('test@example.com');
    expect(component.registrationForm().valid()).toBe(true);

    component.submit();
    expect(component.submitted()).toEqual(component.model());
  });
});
