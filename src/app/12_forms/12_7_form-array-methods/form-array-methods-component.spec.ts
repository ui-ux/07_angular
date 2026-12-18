import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { FormArrayMethodsComponent } from './form-array-methods-component';

describe('FormArrayMethodsComponent', () => {
  let component: FormArrayMethodsComponent;
  let fixture: ComponentFixture<FormArrayMethodsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormArrayMethodsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormArrayMethodsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('pushes, inserts, removes, and reads controls', () => {
    component.push();
    expect(component.names.length).toBe(2);

    component.insert();
    expect(component.names.length).toBe(3);
    expect(component.names.at(0).value).toBe('First');

    component.at();
    expect(component.selectedValue).toBe('First');

    component.removeAt();
    expect(component.names.length).toBe(2);
  });

  it('clears all controls', () => {
    component.clear();
    expect(component.names.length).toBe(0);
  });
});
