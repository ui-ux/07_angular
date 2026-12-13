import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import {
  catchError,
  exhaustMap,
  filter,
  map,
  withLatestFrom,
} from 'rxjs/operators';
import { UserService } from '../../services/user-service';
import {
  loadUsers,
  loadUsersFailure,
  loadUsersSuccess,
} from '../actions/user-actions';
import { AppState } from '../state';
import { selectUserState } from '../selectors/user-selectors';

@Injectable()
export class UsersEffects {
  constructor(
    private actions$: Actions,
    private store: Store<AppState>,
    private userService: UserService,
  ) {}

  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadUsers),
      withLatestFrom(this.store.select(selectUserState)),
      filter(([, state]) => !state.loaded),
      exhaustMap(() =>
        this.userService.getUsers().pipe(
          map((users) => loadUsersSuccess({ users })),
          catchError((error: unknown) =>
            of(
              loadUsersFailure({
                error:
                  error instanceof Error
                    ? error.message
                    : 'Failed to load users.',
              }),
            ),
          ),
        ),
      ),
    ),
  );
}
