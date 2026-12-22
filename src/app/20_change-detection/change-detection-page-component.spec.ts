import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ChangeDetectionPageComponent } from './change-detection-page-component';

describe('ChangeDetectionPageComponent', () => {
  let fixture: ComponentFixture<ChangeDetectionPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChangeDetectionPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChangeDetectionPageComponent);
    fixture.detectChanges();
  });

  it('renders change detection and OnPush examples', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('app-change-detection')).toBeTruthy();
    expect(element.querySelector('app-on-push')).toBeTruthy();
  });
});
