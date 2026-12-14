import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { of } from 'rxjs';
import { RouteParametersDetailsComponent } from './route-parameters-details-component';

describe('RouteParametersDetailsComponent', () => {
  let component: RouteParametersDetailsComponent;
  let fixture: ComponentFixture<RouteParametersDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouteParametersDetailsComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ id: '5' })),
            params: of({ id: '5' }),
            snapshot: {
              paramMap: convertToParamMap({ id: '5' }),
              params: { id: '5' },
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RouteParametersDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows ParamMap and Params API values', () => {
    expect(component.paramMapId).toBe('5');
    expect(component.paramMapAllIds).toEqual(['5']);
    expect(component.paramMapHasId).toBe(true);
    expect(component.paramsId).toBe('5');
    expect(component.snapshotParamMapId).toBe('5');
  });
});
