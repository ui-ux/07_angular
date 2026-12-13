import { Component } from '@angular/core';
import { ChangeDetectionComponent } from './change-detection-component';
import { OnPushComponent } from './on-push-component';
import { LifecycleComponent } from './lifecycle-component';

@Component({
  selector: 'app-angular-concepts',
  standalone: true,
  imports: [ChangeDetectionComponent, OnPushComponent, LifecycleComponent],
  templateUrl: './angular-concepts-component.html',
  styleUrl: './angular-concepts-component.scss',
})
export class AngularConceptsComponent {}
