import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on } from '@ngrx/store';
import {
  addUser,
  deleteUser,
  loadUsers,
  loadUsersFailure,
  loadUsersSuccess,
  selectUser,
  updateUser,
} from '../actions/user-actions';
import { User } from '../../models/user-model';
import { UserState } from '../state';

export const userAdapter: EntityAdapter<User> = createEntityAdapter<User>();

export const initialUserState: UserState = userAdapter.getInitialState({
  selectedUserId: null,
  loading: false,
  loaded: false,
  error: null,
});

export const userReducer = createReducer(
  initialUserState,
  on(loadUsers, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(loadUsersSuccess, (state, { users }) =>
    userAdapter.setAll(users, {
      ...state,
      loading: false,
      loaded: true,
      error: null,
    }),
  ),
  on(loadUsersFailure, (state, { error }) => ({
    ...state,
    loading: false,
    loaded: true,
    error,
  })),
  on(addUser, (state, { user }) => userAdapter.addOne(user, state)),
  on(updateUser, (state, { update }) => userAdapter.updateOne(update, state)),
  on(deleteUser, (state, { id }) => ({
    ...userAdapter.removeOne(id, state),
    selectedUserId: state.selectedUserId === id ? null : state.selectedUserId,
  })),
  on(selectUser, (state, { id }) => ({ ...state, selectedUserId: id })),
);

export const userEntitySelectors = userAdapter.getSelectors();
