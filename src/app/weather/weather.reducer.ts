import { createReducer, on } from "@ngrx/store";
import { Weather } from "./weather.model";
import * as WeatherActions from "./weather.actions"

export const weatherFeatureKey = 'weather';

export interface WeatherState{
        weather:Weather | null;
        topCitiesWeather:Weather[] | [];
        loading:boolean;
        error:string | null;
}
export const initialState :WeatherState = {
        weather:null,
        topCitiesWeather:[],
        loading:false,
        error:null
}

export const weatherReducer = createReducer(
        initialState,
        on(WeatherActions.loadWeather , state =>({
                ...state,
                loading:true
        })),

        on(WeatherActions.loadWeatherSuccess , (state , {weather}) =>({
                ...state,
                loading:false,
                weather:weather
        })),

        on(WeatherActions.loadWeatherFailure , (state , {error}) =>({
                ...state,
                loading:false,
                error:error
        })),

        on(WeatherActions.loadTopCitiesWeather,(state)=>({
                ...state,
                loading:true,
                error:null
        })),

        on(WeatherActions.loadTopCitiesWeatherSuccess , (state , {topWeathers}) =>({
                ...state,
                loading:false,
                topCitiesWeather:topWeathers
        })),

        on(WeatherActions.loadTopCitiesWeatherFailure , (state , {error}) =>({
                ...state,
                loading:false,
                error
        })),

);