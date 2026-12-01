import type { Map } from "mapbox-gl";
import { createContext } from "react";
import type { Destination, RouteInfo, TravelMode } from "../../interfaces/directions";

export interface MapContext {
    isMapReady: boolean;
    map?: Map;
    routeInfo?: RouteInfo;
    destination?: Destination;
    travelMode: TravelMode;
    isLoadingRoute: boolean;

    //metodos
    setMap: (map: Map) => void;
    getRouteBetweenPoints: (start: [number, number], destination: Destination, mode?: TravelMode) => Promise<void>;
    clearRoute: () => void;
}

export const MapContext = createContext({} as MapContext)
