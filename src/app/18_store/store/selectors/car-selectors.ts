import { createFeatureSelector, createSelector } from '@ngrx/store';
import { carAdapter, CarState } from '../reducers/car-reducer';
import { selectRouteParams } from './router-selectors';

export const carsFeatureSelector = createFeatureSelector<CarState>('cars');

const { selectEntities, selectAll } = carAdapter.getSelectors();

export const selectCars = createSelector(carsFeatureSelector, selectAll);

export const selectCarEntities = createSelector(
  carsFeatureSelector,
  selectEntities
);

export const selectCar = createSelector(
  selectCarEntities,
  selectRouteParams,
  (cars, routeParams) => {
    const carId = routeParams?.['carId'];
    return carId ? cars[carId] : undefined;
  }
);

