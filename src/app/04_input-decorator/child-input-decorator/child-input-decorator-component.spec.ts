import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ChildInputDecoratorComponent } from './child-input-decorator-component';
import { AppModule } from '../../app-module';

describe('ChildInputDecoratorComponent', () => {
  let component: ChildInputDecoratorComponent;
  let fixture: ComponentFixture<ChildInputDecoratorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ChildInputDecoratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
