import type { Map, Marker } from "mapbox-gl";
import type { MapState } from "./MapProvider";
import type { Destination, RouteInfo, TravelMode } from "../../interfaces/directions";

type MapAction =
    | { type: 'setMap', payload: Map }
    | { type: 'setMarkers', payload: Marker[] }
    | { type: 'setLoadingRoute' }
    | { type: 'setRoute', payload: { routeInfo: RouteInfo, destination: Destination, travelMode: TravelMode } }
    | { type: 'clearRoute' }


export const MapReducer = (state:MapState, action:MapAction):MapState => {

    switch (action.type) {
        case 'setMap':
            return {
                ...state,
                isMapReady: true,
                map: action.payload
            }
        case 'setMarkers':
            return {
                ...state,
                markers: action.payload
            }
        case 'setLoadingRoute':
            return {
                ...state,
                isLoadingRoute: true
            }
        case 'setRoute':
            return {
                ...state,
                isLoadingRoute: false,
                routeInfo: action.payload.routeInfo,
                destination: action.payload.destination,
                travelMode: action.payload.travelMode
            }
        case 'clearRoute':
            return {
                ...state,
                isLoadingRoute: false,
                routeInfo: undefined,
                destination: undefined
            }
        default:
            return state;
    }
}
