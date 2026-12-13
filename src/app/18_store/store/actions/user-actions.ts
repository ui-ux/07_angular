// user-actions.ts
import { createAction, props } from '@ngrx/store';
import { Update } from '@ngrx/entity';
import { User } from '../../models/user-model';

export const loadUsers = createAction('[Users API] Load Users');
export const loadUsersSuccess = createAction(
  '[Users API] Load Users Success',
  props<{ users: User[] }>(),
);
export const loadUsersFailure = createAction(
  '[Users API] Load Users Failure',
  props<{ error: string }>(),
);
export const addUser = createAction(
  '[Users] Add User',
  props<{ user: User }>(),
);
export const updateUser = createAction(
  '[Users] Update User',
  props<{ update: Update<User> }>(),
);
export const deleteUser = createAction(
  '[Users] Delete User',
  props<{ id: number }>(),
);
export const selectUser = createAction(
  '[Users] Select User',
  props<{ id: number }>(),
);
