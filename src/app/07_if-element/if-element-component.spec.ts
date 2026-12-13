import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { IfElementComponent } from './if-element-component';

describe('IfElementComponent', () => {
  let component: IfElementComponent;
  let fixture: ComponentFixture<IfElementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IfElementComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IfElementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the branch selected by the component property', () => {
    const buttons = fixture.nativeElement.querySelectorAll('button');
    buttons[1].click();
    fixture.detectChanges();

    expect(component.status).toBe('loading');
    expect(fixture.nativeElement.textContent).toContain('Loading data…');

    buttons[2].click();
    fixture.detectChanges();

    expect(component.status).toBe('empty');
    expect(fixture.nativeElement.textContent).toContain('No data available.');
  });
});
