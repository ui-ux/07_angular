import { Component } from '@angular/core';

@Component({
  selector: 'app-route-loading-strategies',
  standalone: true,
  templateUrl: './route-loading-strategies-component.html',
  styleUrl: './route-loading-strategies-component.scss',
})
export class RouteLoadingStrategiesComponent {
  readonly eagerRouteExample = `{
  path: 'route-parameter-lessons',
  component: RouteParametersComponent,
}`;

  readonly lazyRouteExample = `{
  path: 'route-loading-strategies',
  loadComponent: () =>
    import('./17_route-parameters/02_route-loading-strategies/route-loading-strategies-component')
      .then(module => module.RouteLoadingStrategiesComponent),
}`;

  readonly preloadAllExample = `import { PreloadAllModules } from '@angular/router';

RouterModule.forRoot(routes, {
  useHash: true,
  preloadingStrategy: PreloadAllModules,
});`;

  readonly selectivePreloadExample = `{
  path: 'angular-features',
  loadChildren: () =>
    import('./19_angular-features/angular-features-routes')
      .then(module => module.ANGULAR_FEATURES_ROUTES),
  data: { preload: true },
}`;

  readonly selectiveStrategyExample = `import { Injectable } from '@angular/core';
import { PreloadingStrategy, Route } from '@angular/router';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SelectivePreloadingStrategy implements PreloadingStrategy {
  preload(
    route: Route,
    load: () => Observable<unknown>,
  ): Observable<unknown> {
    return route.data?.['preload'] === true ? load() : of(null);
  }
}`;

  readonly selectiveRouterConfigExample = `RouterModule.forRoot(routes, {
  useHash: true,
  preloadingStrategy: SelectivePreloadingStrategy,
});`;

  readonly deferExample = `@defer (on viewport) {
  <app-heavy-chart />
} @placeholder {
  <p>Chart loads when this section enters the viewport.</p>
} @loading (minimum 300ms) {
  <p>Loading chart...</p>
}`;
}
