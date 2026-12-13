import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UserState } from '../state';
import { userEntitySelectors } from '../reducers/user-reducer';

export const selectUserState = createFeatureSelector<UserState>('users');

export const selectAllUsers = createSelector(
  selectUserState,
  userEntitySelectors.selectAll,
);

export const selectCurrentUserId = createSelector(selectUserState, (state) => state.selectedUserId);

export const selectCurrentUser = createSelector(
  selectUserState,
  (state) =>
    state.selectedUserId !== null
      ? state.entities[state.selectedUserId]
      : undefined,
);

export const selectUsersLoading = createSelector(
  selectUserState,
  (state) => state.loading,
);

export const selectUsersLoaded = createSelector(
  selectUserState,
  (state) => state.loaded,
);

export const selectUsersError = createSelector(
  selectUserState,
  (state) => state.error,
);

