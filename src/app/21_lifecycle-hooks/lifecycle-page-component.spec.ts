import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { LifecyclePageComponent } from './lifecycle-page-component';

describe('LifecyclePageComponent', () => {
  let fixture: ComponentFixture<LifecyclePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LifecyclePageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LifecyclePageComponent);
    fixture.detectChanges();
  });

  it('renders the lifecycle example', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('app-lifecycle')).toBeTruthy();
  });
});
