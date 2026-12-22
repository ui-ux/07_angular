import { Component } from '@angular/core';
import { LifecycleComponent } from './00_lifecycle-component/lifecycle-component';

@Component({
  selector: 'app-lifecycle-page',
  imports: [LifecycleComponent],
  templateUrl: './lifecycle-page-component.html',
  styleUrl: './lifecycle-page-component.scss',
})
export class LifecyclePageComponent {}
