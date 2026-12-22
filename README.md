# Angular learning application

This repository is an Angular 21 learning project. Its navigation is organized as
small, focused examples of Angular APIs, runtime behavior, and interview topics.

The Ukrainian interview course is available as a separate Word document:
`ANGULAR_COURSE.docx`. It explains each learning folder, Angular behavior, and
the TypeScript/JavaScript perspective.

## Requirements

- Node.js 20.19+, 22.12+, or 24+
- npm

## Install and run

From the repository root:

```powershell
npm ci
npm start
```

The development server is available at `http://localhost:4200/`.

Build the application with:

```powershell
npm run build
```

Run the complete Vitest suite with:

```powershell
npm test -- --watch=false
```

## Learning sections

| Folder or route | What it demonstrates |
|---|---|
| `00_home`–`10_switch` | Components, templates, events, inputs, outputs, `@for`, `@if`, `ngClass`, `ngStyle`, and `@switch` |
| `11_pipes` | Pure and impure pipe behavior |
| `12_reactive-forms` | Template-driven forms, reactive forms, validation, groups, and arrays |
| `13_0_dependency-injection` | Constructor injection, `inject()`, providers, scopes, and `providedIn` |
| `13_client` | Typed HTTP services, `HttpClient`, loading/error states, and service testing |
| `14_directives` | Custom attribute directives |
| `15_content-projection` | `<ng-content>`, projection slots, and component composition |
| `16_can-deactivate` | Route guard behavior |
| `17_route-parameters` | Split into `00_route-parameters`, `01_nested-routes`, and `02_route-loading-strategies` |
| `18_store` | NgRx actions, reducers, selectors, effects, entity state, and store integration |
| `19_angular-features` | Signals, standalone components, zoneless change detection, and experimental Signal Forms |
| `20_change-detection` | Change Detection, OnPush, input references, signals, and `markForCheck()` |
| `21_lifecycle-hooks` | Component lifecycle hooks, cleanup, and render callbacks |
| `22_environment` | Environment configuration |
| `ANGULAR_COURSE.docx` | Detailed Ukrainian interview course with a conclusion for every learning topic |

## Angular course

The `ANGULAR_COURSE.docx` file is a separate learning document. It explains:

- what each Angular feature does;
- how Angular performs the operation;
- how the behavior maps to JavaScript/TypeScript;
- when to use each API;
- common mistakes and interview-oriented conclusions.

The `@for` lesson is intentionally detailed because it demonstrates:

- embedded view creation;
- stable `track` identity;
- `$index`;
- `@empty`;
- DOM view reuse;
- JavaScript array iteration versus Angular reconciliation.

The Change Detection lesson explains:

- change detection triggers;
- component-tree traversal;
- OnPush scopes;
- `Object.is` input comparison;
- mutable versus immutable object updates;
- signals;
- `markForCheck()`;
- AsyncPipe;
- zoneless notifications.

## Project structure

- `src/main.ts` bootstraps the application through `AppModule`.
- `src/app/app-routes.ts` contains the main route configuration.
- `src/app/app-routing-module.ts` connects the route configuration to Angular Router.
- `src/app/19_angular-features` is a lazy-loaded feature route tree.
- `src/app/20_change-detection` contains Change Detection and OnPush examples.
- `src/app/21_lifecycle-hooks` contains lifecycle hooks and cleanup examples.
- `src/app/22_environment/environment.ts` contains environment configuration.
- `ANGULAR_COURSE.docx` contains the detailed interview course.
- `src/app/18_store/store` contains shared NgRx actions, effects, reducers,
  selectors, and state.

## Testing

The test runner is Angular's unit-test builder with Vitest. Tests are colocated
with components and services under `src/app`.

The test suite covers:

- component creation and rendering;
- interaction and change detection;
- service/API behavior;
- dependency injection overrides;
- navigation links;
- the Word course document;
- Signal Forms;
- Change Detection and OnPush.

## Authentication

`AuthService` is a learning-only imitation. Credentials are checked in the browser,
and the demo token is stored in `localStorage`. This does not protect real pages
or data.

For production, use backend authentication, secure session management, and
server-side authorization rules. Never use demo credentials as real credentials.

## Environment and secrets

`src/app/22_environment/environment.ts` contains frontend configuration.
Do not store secrets in frontend environment files because browser bundles are
publicly downloadable.

## Internationalization and styles

Translations are stored in `src/assets/i18n`. Global styles are in
`src/styles.scss`; feature styles are colocated with their components.

Angular Material is configured in the project. New learning examples should avoid
adding UI dependencies unless the example specifically needs them.
