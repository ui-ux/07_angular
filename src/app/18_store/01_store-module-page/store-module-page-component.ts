import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Car } from '../models/car-model';
import { selectCar, selectCars } from '../store/selectors/car-selectors';
import {
  selectCurrentRoute,
  selectFragment,
  selectQueryParams,
  selectRouteParams,
  selectTitle,
  selectUrl,
} from '../store/selectors/router-selectors';
import { appInit } from '../store/actions/car-actions';
import { AppState } from '../store/state';

@Component({
  standalone: false,
  selector: 'app-store-module-page',
  templateUrl: './store-module-page-component.html',
  styleUrls: ['./store-module-page-component.scss']
})
export class StoreModulePageComponent implements OnInit {
  cars$: Observable<Car[]> = this.store.select(selectCars);
  selectedCar$: Observable<Car | undefined> = this.store.select(selectCar);
  currentRoute$ = this.store.select(selectCurrentRoute);
  currentRouteFragment$ = this.store.select(selectFragment);
  currentQueryParams$ = this.store.select(selectQueryParams);
  currentRouteParams$ = this.store.select(selectRouteParams);
  currentUrl$ = this.store.select(selectUrl);
  currentTitle$ = this.store.select(selectTitle);

  constructor(private store: Store<AppState>) {}

  ngOnInit(): void {
    const cars: Car[] = [
      { id: '1', year: '2022', make: 'Toyota', model: 'Corolla' },
      { id: '2', year: '2021', make: 'Honda', model: 'Civic' },
      { id: '3', year: '2020', make: 'Ford', model: 'Mustang' },
      { id: '4', year: '2019', make: 'Chevrolet', model: 'Camaro' },
      { id: '5', year: '2018', make: 'Nissan', model: 'Altima' },
    ];

    this.store.dispatch(appInit({ cars }));
  }
}
