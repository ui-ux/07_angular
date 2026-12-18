import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-change-streams',
  templateUrl: './reactive-change-streams-component.html',
  imports: [ReactiveFormsModule],
})
export class ReactiveChangeStreamsComponent {
  readonly name = new FormControl('', [
    Validators.required,
    Validators.minLength(3),
  ]);
  readonly valueChanges: string[] = [];
  readonly statusChanges: string[] = [];

  constructor() {
    const destroyRef = inject(DestroyRef);

    this.name.valueChanges
      .pipe(takeUntilDestroyed(destroyRef))
      .subscribe((value) => {
        this.valueChanges.unshift(value ?? '');
      });

    this.name.statusChanges
      .pipe(takeUntilDestroyed(destroyRef))
      .subscribe((status) => {
        this.statusChanges.unshift(status);
      });
  }

  reset(): void {
    this.name.reset();
    this.valueChanges.length = 0;
    this.statusChanges.length = 0;
  }
}
