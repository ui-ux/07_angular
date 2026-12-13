import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { NgRxJsonComponent } from './ng-rx-json-component';
import { AppModule } from '../../app-module';

describe('NgRxJsonComponent', () => {
  let component: NgRxJsonComponent;
  let fixture: ComponentFixture<NgRxJsonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgRxJsonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
