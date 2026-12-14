import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ParamMap, Params, Router } from '@angular/router';
import { routeLessons } from '../00_route-parameters-data/route-parameters-data';
import type { RouteLesson } from '../00_route-parameters-models/route-lesson-model';

@Component({
  selector: 'app-route-parameters-details',
  templateUrl: './route-parameters-details-component.html',
  styleUrl: './route-parameters-details-component.scss',
})
export class RouteParametersDetailsComponent implements OnInit {
  listId: string | null = null;
  readonly lessons = routeLessons;
  readonly paramMap = signal<ParamMap | null>(null);
  readonly params = signal<Params | null>(null);

  private readonly destroyRef = inject(DestroyRef);

  get selectedLesson(): RouteLesson | undefined {
    return this.lessons.find((lesson) => lesson.id === Number(this.listId));
  }

  get paramMapId(): string | null {
    return this.paramMap()?.get('id') ?? null;
  }

  get paramMapAllIds(): readonly string[] {
    return this.paramMap()?.getAll('id') ?? [];
  }

  get paramMapHasId(): boolean {
    return this.paramMap()?.has('id') ?? false;
  }

  get paramMapHasName(): boolean {
    return this.paramMap()?.has('name') ?? false;
  }

  get paramsId(): string | undefined {
    return this.params()?.['id'];
  }

  get snapshotParamMapId(): string | null {
    return this.route.snapshot.paramMap.get('id');
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((paramMap: ParamMap) => {
        this.paramMap.set(paramMap);
        this.listId = paramMap.get('id');
      });

    this.route.params.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params: Params) => {
      this.params.set(params);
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
}
