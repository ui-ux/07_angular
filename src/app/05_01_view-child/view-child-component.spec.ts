import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ViewChildComponent } from './view-child-component';

describe('ViewChildComponent', () => {
  let fixture: ComponentFixture<ViewChildComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewChildComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewChildComponent);
    fixture.detectChanges();
  });

  it('changes text on the element accessed with ViewChild', () => {
    const element = fixture.nativeElement.querySelector('div') as HTMLDivElement;
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;

    button.click();
    fixture.detectChanges();

    expect(element.textContent).toBe('New Text');
  });
});
