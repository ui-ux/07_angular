import { createReducer, on } from '@ngrx/store';
import { appInit } from '../actions/car-actions';
import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { Car } from '../../models/car-model';

export type CarState = EntityState<Car>;

export const carAdapter = createEntityAdapter<Car>({
  selectId: (car: Car) => car.id,
});

const initialState = carAdapter.getInitialState();

export const carReducer = createReducer<CarState>(
  initialState,
  on(appInit, (state, { cars }) => carAdapter.addMany(cars, state))
);
