import { Component } from '@angular/core';
import { LifecycleComponent } from './lifecycle-component';

@Component({
  selector: 'app-lifecycle-page',
  standalone: true,
  imports: [LifecycleComponent],
  templateUrl: './lifecycle-page-component.html',
  styleUrl: './lifecycle-page-component.scss',
})
export class LifecyclePageComponent {}
