import * as loadActions from './weather.actions';
import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { catchError, forkJoin, map, mergeMap, of, switchMap } from 'rxjs';
import { environment } from '../../environments/environment';


@Injectable()
export class WeatherEffects {

        private actions$ = inject(Actions);
        private http = inject(HttpClient);

        loadWeather$ = createEffect(() =>
                this.actions$.pipe(
                        ofType(loadActions.loadWeather),
                        switchMap(({ city }) =>
                                this.http.get<any>(`${environment.apiUrl}=${city}&${environment.appId}`)
                                        .pipe(
                                                map(res =>
                                                        loadActions.loadWeatherSuccess({
                                                                weather: {
                                                                        city: res.name,
                                                                        temperature: res.main.temp,
                                                                        humidity: res.main.humidity,
                                                                        description: res.weather[0].description
                                                                }
                                                        }),
                                                        catchError(err => of(loadActions.loadWeatherFailure({ error: err.message || 'Failed to load the message' })))
                                                )
                                        )

                        )
                )
        );

        loadTopCitiesWeather$ = createEffect(() =>
                this.actions$.pipe(
                        ofType(loadActions.loadTopCitiesWeather),
                        mergeMap(() => {
                                const topCities = [
                                        'Cairo','Aswan','Alexandria','Marrakesh',
                                        'London', 'New York', 'Tokyo','Beijing',
                                        'Shanghai', 'Paris', 'Moscow','Berlin','Istanbul', 
                                        'Madrid','Amsterdam', 'Sydney', 
                                        'Toronto', 'Rome', 
                                        'Singapore','Bangkok', 'Los Angeles', 
                                         'Mumbai','Rio de Janeiro','São Paulo',
                                ];

                                return forkJoin(topCities.map(city => this.http.get<any>(`${environment.apiUrl}=${city}&${environment.appId}`))).pipe(
                                        map(responses =>
                                                loadActions.loadTopCitiesWeatherSuccess({
                                                        topWeathers: responses.map(res => ({
                                                                city: res.name,
                                                                temperature: res.main.temp,
                                                                humidity: res.main.humidity,
                                                                description: res.weather[0].description
                                                        }))
                                                })
                                        ),
                                        catchError((err) => of(loadActions.loadTopCitiesWeatherFailure({ error: err.message || 'Failed to load top cities' })))
                                )
                        })
                )
        )
} 