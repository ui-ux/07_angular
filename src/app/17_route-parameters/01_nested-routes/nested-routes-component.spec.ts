import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { of } from 'rxjs';
import { NestedRoutesComponent } from './nested-routes-component';

describe('NestedRoutesComponent', () => {
  let fixture: ComponentFixture<NestedRoutesComponent>;
  let component: NestedRoutesComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NestedRoutesComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ id: '5' })),
            snapshot: { paramMap: convertToParamMap({ id: '5' }) },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(NestedRoutesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('reads the parent route parameter', () => {
    expect(component.id()).toBe('5');
  });
});
