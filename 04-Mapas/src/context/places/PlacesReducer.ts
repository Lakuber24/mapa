import type { Feature } from "../../interfaces/places";
import type { PlacesState } from "./PlacesProvider";

type PlacesAction =
    | {type:'setUserLocation', payload: [number, number]}
    | {type:'setPlaces', payload: Feature[]}
    | {type:'setLoadingPlaces'}
    
export const PlacesReducer = (state: PlacesState, action: PlacesAction): PlacesState => {

    switch (action.type) {
        case 'setUserLocation':
            return {
                ...state,
                isLoading: false,
                userLocation: action.payload
            }
        case 'setPlaces':
            return {
                ...state,
                places: action.payload,
                isLoadingPlaces: false
            }
        case 'setLoadingPlaces':
            return {
                ...state,
                isLoadingPlaces: true,
                places: []
            }
        default:
            return state;
    }
}