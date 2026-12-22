import { Component } from '@angular/core';
import { ChangeDetectionComponent } from './00_change-detection/change-detection-component';
import { OnPushComponent } from './01_on-push/on-push-component';

@Component({
  selector: 'app-change-detection-page',
  standalone: true,
  imports: [ChangeDetectionComponent, OnPushComponent],
  templateUrl: './change-detection-page-component.html',
  styleUrl: './change-detection-page-component.scss',
})
export class ChangeDetectionPageComponent {}
