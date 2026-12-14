import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-nested-routes',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './nested-routes-component.html',
  styleUrl: './nested-routes-component.scss',
})
export class NestedRoutesComponent implements OnInit {
  readonly id = signal<string | null>(null);

  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        this.id.set(params.get('id'));
      });
  }

  goOne(): void {
    this.router.navigate(['test-one'], { relativeTo: this.route });
  }

  goTwo(): void {
    this.router.navigate(['test-two'], { relativeTo: this.route });
  }

  back(): void {
    this.router.navigate(['home/route-parameter-lessons', this.id()]);
  }
}
