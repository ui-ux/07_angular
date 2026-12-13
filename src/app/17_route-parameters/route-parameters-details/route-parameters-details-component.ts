import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap, Router, RouterOutlet } from '@angular/router';
import { routeLessons } from '../00_route-parameters-data/route-parameters-data';
import type { RouteLesson } from '../00_route-parameters-models/route-lesson-model';

@Component({
  imports: [RouterOutlet],
  selector: 'app-route-parameters-details',
  templateUrl: './route-parameters-details-component.html',
  styleUrl: './route-parameters-details-component.scss',
})
export class RouteParametersDetailsComponent implements OnInit {
  listId: string | null = null;
  readonly lessons = routeLessons;

  get selectedLesson(): RouteLesson | undefined {
    return this.lessons.find((lesson) => lesson.id === Number(this.listId));
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    console.log('RouteParametersDetailsComponent initialized');
    // let id = this.route.snapshot.paramMap.get('id');
    // this.listId = id;
    this.route.paramMap.subscribe((params: ParamMap) => {
      this.listId = params.get('id');
      console.log('RouteParametersDetailsComponent initialized');
      console.log(this.listId);
    });
  }

  goPrev() {
    const currentId = Number(this.listId);
    const previousId = currentId - 1;
    if (Number.isInteger(currentId) && previousId >= 1) {
      this.router.navigate(['home/route-parameter-lessons', previousId]);
    }
  }

  goNext() {
    const currentId = Number(this.listId);
    const nextId = currentId + 1;
    if (Number.isInteger(currentId) && nextId < 6) {
      this.router.navigate(['home/route-parameter-lessons', nextId]);
    }
  }

  back() {
    this.router.navigate(['home/route-parameter-lessons']);
  }

  goOne() {
    this.router.navigate(['test-one'], { relativeTo: this.route });
  }

  goTwo() {
    this.router.navigate(['test-two'], { relativeTo: this.route });
  }
}
