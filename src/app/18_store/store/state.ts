import { EntityState } from '@ngrx/entity';
import { RouterReducerState } from '@ngrx/router-store';
import { Article } from '../models/article-model';
import { PeriodicElement } from '../models/periodic-element-model';
import { User } from '../models/user-model';
import { CarState } from './reducers/car-reducer';

export interface PeriodicElementState {
  elements: PeriodicElement[];
  filter: string;
}

export interface UserState extends EntityState<User> {
  selectedUserId: number | null;
  loading: boolean;
  loaded: boolean;
  error: string | null;
}

export interface AppState {
  article: Article[];
  cars: CarState;
  periodicElements: PeriodicElementState;
  router: RouterReducerState;
  users: UserState;
}
