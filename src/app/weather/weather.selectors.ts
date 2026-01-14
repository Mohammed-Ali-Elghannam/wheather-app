import * as fromWeather from './weather.reducer';
import { createFeatureSelector, createSelector } from "@ngrx/store";
import { weatherFeatureKey, WeatherState } from './weather.reducer';

export const selectWeatherState = createFeatureSelector<WeatherState>(weatherFeatureKey);

export const selectWeather = createSelector(
        selectWeatherState,
        state => state.weather
);

export const selectTopCitiesWeather = createSelector(
        selectWeatherState,
        state => state.topCitiesWeather
)

export const selectLoading = createSelector(
        selectWeatherState,
        state => state.loading
);

export const selectError = createSelector(
        selectWeatherState,
        state => state.error
);
