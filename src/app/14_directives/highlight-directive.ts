import {
  Directive,
  ElementRef,
  HostBinding,
  HostListener,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Renderer2,
  SimpleChanges,
} from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class HighlightDirective implements OnInit, OnChanges, OnDestroy {
  @Input() appHighlight = '★';
  @Input() appHighlightActiveClass = 'app-highlight-active';
  private active = false;

  @HostBinding('style.backgroundColor')
  backgroundColor = '';

  @HostBinding('style.color')
  color = '';

  @HostBinding('style.borderColor')
  borderColor = '';

  @HostListener('mouseenter')
  @HostListener('focus')
  highlight(): void {
    this.active = true;
    this.renderer.addClass(this.elementRef.nativeElement, this.appHighlightActiveClass);
    this.backgroundColor = '#dbeafe';
    this.color = '#1e40af';
    this.borderColor = '#2563eb';
  }

  @HostListener('mouseleave')
  @HostListener('blur')
  reset(): void {
    this.active = false;
    this.renderer.removeClass(this.elementRef.nativeElement, this.appHighlightActiveClass);
    this.backgroundColor = '';
    this.color = '';
    this.borderColor = '';
  }

  private iconElement: HTMLElement | null = null;

  constructor(
    private elementRef: ElementRef<HTMLElement>,
    private renderer: Renderer2,
  ) {}

  ngOnInit(): void {
    this.iconElement = this.renderer.createElement('span');
    this.renderer.addClass(this.iconElement, 'app-highlight-icon');
    this.renderer.setAttribute(this.iconElement, 'aria-hidden', 'true');
    this.updateIconText();
    this.renderer.appendChild(this.elementRef.nativeElement, this.iconElement);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['appHighlight'] && this.iconElement) {
      this.updateIconText();
    }

    if (changes['appHighlightActiveClass'] && changes['appHighlightActiveClass'].previousValue) {
      this.renderer.removeClass(
        this.elementRef.nativeElement,
        changes['appHighlightActiveClass'].previousValue,
      );
      if (this.active) {
        this.renderer.addClass(this.elementRef.nativeElement, this.appHighlightActiveClass);
      }
    }
  }

  private updateIconText(): void {
    if (this.iconElement) {
      this.renderer.setProperty(this.iconElement, 'textContent', this.appHighlight || '★');
    }
  }

  ngOnDestroy(): void {
    if (this.iconElement) {
      this.renderer.removeChild(this.elementRef.nativeElement, this.iconElement);
    }
  }
}
