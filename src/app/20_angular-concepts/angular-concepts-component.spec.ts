import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { AngularConceptsComponent } from './angular-concepts-component';

describe('AngularConceptsComponent', () => {
  let fixture: ComponentFixture<AngularConceptsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AngularConceptsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AngularConceptsComponent);
    fixture.detectChanges();
  });

  it('renders change detection and OnPush examples', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('app-change-detection')).toBeTruthy();
    expect(element.querySelector('app-on-push')).toBeTruthy();
    expect(element.querySelector('app-lifecycle')).toBeTruthy();
  });
});
