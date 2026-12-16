import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { ElementsModelViewComponent } from './elements-model-view-component';
import { AppModule } from '../app-module';

describe('ElementsModelViewComponent', () => {
  let component: ElementsModelViewComponent;
  let fixture: ComponentFixture<ElementsModelViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ElementsModelViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders a property-bound value', () => {
    const propertyBoundInput = fixture.nativeElement.querySelector(
      'input[readonly]',
    ) as HTMLInputElement;

    expect(propertyBoundInput.value).toBe('your Name');
  });

  it('updates a writable signal with update()', () => {
    const updateInput = fixture.nativeElement.querySelector(
      '#signal-name-update',
    ) as HTMLInputElement;

    updateInput.value = 'Grace';
    updateInput.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    expect(component.signalPerson().name).toBe('Grace');
  });

  it('recalculates a computed value from its source signal', () => {
    const computedLength = fixture.nativeElement.querySelector(
      '#computed-name-length',
    ) as HTMLElement;
    const computedSourceInput = fixture.nativeElement.querySelector(
      '#computed-name-update',
    ) as HTMLInputElement;

    expect(computedLength.textContent?.trim()).toBe('3');

    computedSourceInput.value = 'Grace';
    computedSourceInput.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    expect(component.computedPerson().name).toBe('Grace');
    expect(component.computedPersonNameLength()).toBe(5);
    expect(computedLength.textContent?.trim()).toBe('5');
  });
});
