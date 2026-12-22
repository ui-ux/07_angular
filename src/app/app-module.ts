import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { AppComponent } from './app-component';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { AppRoutingModule } from './app-routing-module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { AuthenticationComponent } from './000_authentication/authentication-component';
import { NgRxMainComponent } from './18_store/02_ng-rx-main/ng-rx-main-component';
import { StoreModule } from '@ngrx/store';
import { articleReducer } from './18_store/store/reducers/article-reducer';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { NgRxPeriodicComponent } from './18_store/03_ng-rx-main-periodic/ng-rx-periodic-component';
import { MatInputModule } from '@angular/material/input';
import { EffectsModule } from '@ngrx/effects';
import { periodicElementReducer } from './18_store/store/reducers/periodic-element-reducer';
import { NgRxJsonComponent } from './18_store/04_ng-rx-json/ng-rx-json-component';
import { UsersEffects } from './18_store/store/effects/users-effects';
import { userReducer } from './18_store/store/reducers/user-reducer';
import { routerReducer, StoreRouterConnectingModule } from '@ngrx/router-store';
import { StoreModulePageComponent } from './18_store/01_store-module-page/store-module-page-component';
import { carReducer } from './18_store/store/reducers/car-reducer';
import { NgrxEntityComponent } from './18_store/05_ngrx-entity/ngrx-entity-component';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { environment } from './22_environment/environment';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

@NgModule({
  declarations: [
    AppComponent,
    AuthenticationComponent,
    NgRxMainComponent,
    NgRxPeriodicComponent,
    NgRxJsonComponent,
    StoreModulePageComponent,
    NgrxEntityComponent,
  ],
  imports: [
    StoreModule.forRoot({
      periodicElements: periodicElementReducer,
      article: articleReducer,
      router: routerReducer,
      cars: carReducer,
      users: userReducer,
    }),
    StoreRouterConnectingModule.forRoot(),
    StoreDevtoolsModule.instrument({
      maxAge: 25,
      logOnly: environment.production,
    }),
    EffectsModule.forRoot([UsersEffects]),

    BrowserModule,
    CommonModule,
    RouterOutlet,
    AppRoutingModule,
    MatTableModule,
    MatSortModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
  ],
  providers: [provideHttpClient(), provideAnimationsAsync()],
  bootstrap: [AppComponent],
})
export class AppModule {}
