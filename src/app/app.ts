import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import * as fromSelectors from './weather/weather.selectors'
import * as fromActions from './weather/weather.actions'
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';




@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  protected title = 'weather-app';

  city: string = '';
  store = inject(Store);

  topCitiesWeather$ = this.store.select(fromSelectors.selectTopCitiesWeather);
  weather$ = this.store.select(fromSelectors.selectWeather);
  error$ = this.store.select(fromSelectors.selectError);
  loading$ = this.store.select(fromSelectors.selectLoading);

  ngOnInit(): void {
    this.store.dispatch(fromActions.loadTopCitiesWeather());
  }

  getTemperatureClass(temp: number): string {
    if (temp >= 30) {
      return 'hot';
    } else if (temp >= 20) {
      return 'warm';
    } else if (temp >= 10) {
      return 'cool';
    } else {
      return 'cold';
    }
  }

  getWeather() {
    this.store.dispatch(fromActions.loadWeather({ city: this.city }));
  }
}
