import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ForParentComponent } from './for-parent-component';
import { AppModule } from '../app-module';

describe('ForParentComponent', () => {
  let component: ForParentComponent;
  let fixture: ComponentFixture<ForParentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ForParentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders and updates the regular array without signals', () => {
    expect(component.regularItems).toHaveLength(3);
    const buttons = fixture.nativeElement.querySelectorAll(
      'button',
    ) as NodeListOf<HTMLButtonElement>;
    buttons[0].click();
    fixture.detectChanges();

    expect(component.regularItems).toHaveLength(4);
    expect(fixture.nativeElement.textContent).toContain('New item');
  });

  it('renders and updates the signal list', () => {
    expect(component.signalItems()).toHaveLength(3);
    const buttons = fixture.nativeElement.querySelectorAll(
      'button',
    ) as NodeListOf<HTMLButtonElement>;
    buttons[1].click();
    fixture.detectChanges();

    expect(component.signalItems()).toHaveLength(4);
  });

  it('shows the empty-list branch', () => {
    component.regularItems = [];
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('No items.');
  });

  it('explains track and @empty', () => {
    const text = fixture.nativeElement.textContent as string;

    expect(text).toContain('track item.id');
    expect(text).toContain('@empty');
  });
});
