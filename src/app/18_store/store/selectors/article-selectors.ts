import { createSelector } from '@ngrx/store';
import { AppState } from '../state';

export const selectArticles = createSelector(
  (state: AppState) => state.article,
  (articles) => articles,
);
