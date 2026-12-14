import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { routeLessons } from './00_route-parameters-data/route-parameters-data';
import type { RouteLesson } from './00_route-parameters-models/route-lesson-model';

@Component({
  selector: 'app-route-parameters',
  templateUrl: './route-parameters-component.html',
  styleUrl: './route-parameters-component.scss',
})
export class RouteParametersComponent {
  readonly list = routeLessons;

  constructor(private router: Router) {}

  onSelect(item: RouteLesson) {
    this.router.navigate(['home/route-parameter-lessons', item.id]);
  }
}
