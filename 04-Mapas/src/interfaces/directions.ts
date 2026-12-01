// Forma de la respuesta de la API de Directions (vista en el playground de Mapbox)
export interface DirectionsResponse {
    routes:    Route[];
    waypoints: Waypoint[];
    code:      string;
    uuid:      string;
}

export interface Route {
    weight_name: string;
    weight:      number;
    duration:    number;   // segundos
    distance:    number;   // metros
    legs:        Leg[];
    geometry:    Geometry;
}

export interface Geometry {
    coordinates: number[][];
    type:        string;
}

export interface Leg {
    summary:  string;
    weight:   number;
    duration: number;
    distance: number;
}

export interface Waypoint {
    distance: number;
    name:     string;
    location: number[];
}

// Medios de transporte que acepta la API
export type TravelMode = 'driving' | 'walking' | 'cycling';

export interface RouteInfo {
    kms:     number;
    minutes: number;
}

export interface Destination {
    name:   string;
    coords: [number, number];
}
