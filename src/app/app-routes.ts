import { Routes } from '@angular/router';
import { AuthenticationComponent } from './000_authentication/authentication-component';
import { AuthGuard } from './13_client/guards/auth-guard';
import { HomeComponent } from './00_home/home-component';
import { ElementsModelViewComponent } from './02_elements-model-view/elements-model-view-component';
import { EventComponent } from './03_event/event-component';
import { OutputParentComponent } from './05_00_output-parent/output-parent-component';
import { ForParentComponent } from './06_for/for-parent-component';
import { IfElementComponent } from './07_if-element/if-element-component';
import { NgClassComponent } from './08_ng-class/ng-class-component';
import { NgStyleComponent } from './09_ng-style/ng-style-component';
import { SwitchComponent } from './10_switch/switch-component';
import { PipesComponent } from './11_pipes/pipes-component';
import { ClientComponent } from './13_client/pages/00_client/client-component';
import { PagedListBasicComponent } from './13_client/pages/01_00_paged-list-basic/paged-list-basic-component';
import { PagedListComponent } from './13_client/pages/01_01_paged-list/paged-list-component';
import { CreatePostComponent } from './13_client/pages/02_00_create-post/create-post-component';
import { UpdateTitleComponent } from './13_client/pages/03_update-title/update-title-component';
import { UpdateAllTitlesComponent } from './13_client/pages/04_update-all-titles/update-all-titles-component';
import { PostByIdComponent } from './13_client/pages/02_01_post-by-id/post-by-id-component';
import { DeletePostComponent } from './13_client/pages/05_delete-post/delete-post-component';
import { DependencyInjectionComponent } from './13_0_dependency-injection/dependency-injection-component';
import { ChangeDetectionPageComponent } from './20_change-detection/change-detection-page-component';
import { LifecyclePageComponent } from './21_lifecycle-hooks/lifecycle-page-component';
import { DirectivesComponent } from './14_directives/component/directives-component';
import { UnsavedChangesComponent } from './16_0_can-deactivate/unsaved-changes-component';
import { UnsavedChangesGuard } from './16_0_can-deactivate/unsaved-changes-guard';
import { CanActivateComponent } from './16_1_can-activate/can-activate-component';
import { CanActivateGuard } from './16_1_can-activate/can-activate-guard';
import { TemplateDirectiveFormsComponent } from './12_forms/12_1_template-driven-forms/template-driven-forms-component';
import { ReactiveFormsComponent } from './12_forms/12_2_reactive-forms/reactive-forms-component';
import { ReactiveValidationComponent } from './12_forms/12_3_reactive-validation/reactive-validation-component';
import { ReactiveGroupsArraysComponent } from './12_forms/12_4_reactive-groups-arrays/reactive-groups-arrays-component';
import { PageNotFoundComponent } from './01_page-not-found/page-not-found-component';
import { RouteParametersComponent } from './17_route-parameters/00_route-parameters/route-parameters-component';
import { RouteParametersDetailsComponent } from './17_route-parameters/00_route-parameters/route-parameters-details/route-parameters-details-component';
import { NestedRoutesComponent } from './17_route-parameters/01_nested-routes/nested-routes-component';
import { ChildTestOneComponent } from './17_route-parameters/01_nested-routes/child-test-one/child-test-one-component';
import { ChildTestTwoComponent } from './17_route-parameters/01_nested-routes/child-test-two/child-test-two-component';
import { NgRxMainComponent } from './18_store/02_ng-rx-main/ng-rx-main-component';
import { NgRxPeriodicComponent } from './18_store/03_ng-rx-main-periodic/ng-rx-periodic-component';
import { NgRxJsonComponent } from './18_store/04_ng-rx-json/ng-rx-json-component';
import { UsersGuard } from './18_store/04_ng-rx-json/guards/users-guard';
import { StoreModulePageComponent } from './18_store/01_store-module-page/store-module-page-component';
import { NgrxEntityComponent } from './18_store/05_ngrx-entity/ngrx-entity-component';
import { InputDecoratorComponent } from './04_input-decorator/input-decorator-component';
import { ContentProjectionComponent } from './15_content-projection/component/content-projection-component';
import { ViewChildComponent } from './05_01_view-child/view-child-component';
import { SignalFormsComponent } from './12_forms/12_5_signal-forms/signal-forms-component';
import { ReactiveChangeStreamsComponent } from './12_forms/12_6_reactive-change-streams/reactive-change-streams-component';
import { FormArrayMethodsComponent } from './12_forms/12_7_form-array-methods/form-array-methods-component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: AuthenticationComponent },
  {
    path: 'home',
    component: HomeComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'elements-model-view' },
      { path: 'elements-model-view', component: ElementsModelViewComponent },
      { path: 'event', component: EventComponent },
      { path: 'input-decorator', component: InputDecoratorComponent },
      { path: 'output-parent', component: OutputParentComponent },
      { path: 'view-child', component: ViewChildComponent },
      { path: 'for-parent', component: ForParentComponent },
      { path: 'if-element', component: IfElementComponent },
      { path: 'ng-class', component: NgClassComponent },
      { path: 'ng-style', component: NgStyleComponent },
      { path: 'switch', component: SwitchComponent },
      { path: 'pipes', component: PipesComponent },
      { path: 'client', component: ClientComponent },
      { path: 'client-paged-basic', component: PagedListBasicComponent },
      { path: 'client-paged', component: PagedListComponent },
      { path: 'client-create-post', component: CreatePostComponent },
      { path: 'client-update-title', component: UpdateTitleComponent },
      { path: 'client-update-all-titles', component: UpdateAllTitlesComponent },
      { path: 'client-post-by-id', component: PostByIdComponent },
      { path: 'client-delete-post', component: DeletePostComponent },
      { path: 'directives', component: DirectivesComponent },
      { path: 'content-projection', component: ContentProjectionComponent },
      {
        path: 'can-deactivate',
        component: UnsavedChangesComponent,
        canDeactivate: [UnsavedChangesGuard],
      },
      { path: 'can-activate', component: CanActivateComponent },
      {
        path: 'can-activate-protected',
        component: CanActivateComponent,
        canActivate: [CanActivateGuard],
      },
      {
        path: 'dependency-injection',
        component: DependencyInjectionComponent,
      },
      { path: 'template-directive-forms', component: TemplateDirectiveFormsComponent },
      { path: 'template-driven-forms', component: TemplateDirectiveFormsComponent },
      { path: 'reactive-forms', component: ReactiveFormsComponent },
      { path: 'reactive-validation', component: ReactiveValidationComponent },
      { path: 'reactive-groups-arrays', component: ReactiveGroupsArraysComponent },
      { path: 'signal-forms', component: SignalFormsComponent },
      { path: 'reactive-change-streams', component: ReactiveChangeStreamsComponent },
      { path: 'form-array-methods', component: FormArrayMethodsComponent },
      {
        path: 'route-parameter-lessons',
        component: RouteParametersComponent,
        pathMatch: 'full',
      },
      {
        path: 'route-parameter-lessons/:id',
        component: RouteParametersDetailsComponent,
      },
      {
        path: 'nested-routes/:id',
        component: NestedRoutesComponent,
        children: [
          { path: 'test-one', component: ChildTestOneComponent },
          { path: 'test-two', component: ChildTestTwoComponent },
        ],
      },
      // Lazy loading on navigation: fetch this page when its route is first opened.
      {
        path: 'route-loading-strategies',
        loadComponent: () =>
          import('./17_route-parameters/02_route-loading-strategies/route-loading-strategies-component').then(
            (module) => module.RouteLoadingStrategiesComponent,
          ),
      },
      { path: 'ngrx', component: NgRxMainComponent },
      { path: 'ngrx-periodic', component: NgRxPeriodicComponent },
      { path: 'ngrx-json', component: NgRxJsonComponent, canActivate: [UsersGuard] },
      {
        path: 'store-routing-page/:carId',
        component: StoreModulePageComponent,
        title: 'Store Routing Page',
      },
      { path: 'ngrx-entity', component: NgrxEntityComponent },
      // Lazy-load the Angular Features route tree when navigating to it.
      {
        path: 'angular-features',
        data: { preload: true },
        loadChildren: () =>
          import('./19_angular-features/angular-features-routes').then(
            (module) => module.ANGULAR_FEATURES_ROUTES,
          ),
      },
      {
        path: 'angular-change-detection',
        component: ChangeDetectionPageComponent,
      },
      {
        path: 'angular-lifecycle-hooks',
        component: LifecyclePageComponent,
      },
    ],
  },
  { path: '**', component: PageNotFoundComponent },
];
