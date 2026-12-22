import {
  afterEveryRender,
  afterNextRender,
  Component,
  DestroyRef,
  DoCheck,
  inject,
  input,
  OnChanges,
  OnDestroy,
  OnInit,
  signal,
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  SimpleChanges,
  viewChild,
  ElementRef,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-lifecycle',
  templateUrl: './lifecycle-component.html',
  styleUrl: './lifecycle-component.scss',
})
export class LifecycleComponent
  implements
    OnChanges,
    OnInit,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  readonly name = input('Angular');
  readonly logs = signal<string[]>([]);
  readonly streamValue = signal('');
  readonly streamEmitCount = signal(0);
  readonly nextRenderStatus = signal('waiting');
  readonly stream = new Subject<string>();
  readonly lifecycleView = viewChild<ElementRef<HTMLElement>>('lifecycleView');

  private readonly destroyRef = inject(DestroyRef);
  private doCheckCount = 0;
  private afterContentCheckedCount = 0;
  private afterViewCheckedCount = 0;

  constructor() {
    this.stream.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((value) => {
      this.streamValue.set(value);
      this.streamEmitCount.update((count) => count + 1);
      this.addLog(`stream: ${value}`);
    });

    this.destroyRef.onDestroy(() => {
      this.addLog('DestroyRef.onDestroy callback');
    });

    afterNextRender(() => {
      this.nextRenderStatus.set('completed');
      this.addLog('afterNextRender callback');
    });

    afterEveryRender(() => {
      // afterEveryRender is for post-render work. Do not mutate component state here.
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const change = changes['name'];
    if (change) {
      this.addLog(`ngOnChanges: ${String(change.previousValue)} -> ${String(change.currentValue)}`);
    }
  }

  ngOnInit(): void {
    this.addLog('ngOnInit');
  }

  ngDoCheck(): void {
    this.doCheckCount += 1;
  }

  ngAfterContentInit(): void {
    this.addLog('ngAfterContentInit');
  }

  ngAfterContentChecked(): void {
    this.afterContentCheckedCount += 1;
  }

  ngAfterViewInit(): void {
    const element = this.lifecycleView()?.nativeElement;
    this.addLog(`ngAfterViewInit: view=${element ? 'ready' : 'missing'}`);
  }

  ngAfterViewChecked(): void {
    this.afterViewCheckedCount += 1;
  }

  ngOnDestroy(): void {
    this.addLog('ngOnDestroy');
  }

  emitStreamValue(): void {
    this.stream.next('value');
  }

  private addLog(log: string): void {
    this.logs.update((logs) => [...logs, log]);
  }
}
