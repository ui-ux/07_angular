import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { routes } from './app-routes';
import { SelectivePreloadingStrategy } from './17_route-parameters/02_route-loading-strategies/selective-preloading-strategy';

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      useHash: true,
      preloadingStrategy: SelectivePreloadingStrategy,
    }),
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
