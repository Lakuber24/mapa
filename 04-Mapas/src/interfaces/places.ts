export interface PlacesResponse {
    type:        string;
    features:    Feature[];
    attribution: string;
    response_id: string;
}

export interface Feature {
    type:       string;
    geometry:   Geometry;
    properties: Properties;
}

export interface Geometry {
    coordinates: number[];
    type:        string;
}

export interface Properties {
    name:             string;
    mapbox_id:        string;
    feature_type:     string;
    address:          string;
    full_address:     string;
    place_formatted:  string;
    context:          Context;
    coordinates:      Coordinates;
    language:         string;
    maki:             string;
    poi_category:     string[];
    poi_category_ids: string[];
    external_ids:     ExternalIDS;
    metadata:         Metadata;
    distance:         number;
    name_preferred?:  string;
}

export interface Context {
    country:  Country;
    postcode: Place;
    place:    Place;
    address?: Address;
    street:   Street;
}

export interface Address {
    name:           string;
    address_number: string;
    street_name:    string;
}

export interface Country {
    name:                 string;
    country_code:         string;
    country_code_alpha_3: string;
}

export interface Place {
    id:   ID;
    name: string;
}

export type ID = "dXJuOm1ieHBsYzpqa2d5" | "dXJuOm1ieHBsYzpBWmx1TWc" | "dXJuOm1ieHBsYzpBWmtPTWc";

export interface Street {
    name: string;
}

export interface Coordinates {
    latitude:        number;
    longitude:       number;
    routable_points: RoutablePoint[];
}

export interface RoutablePoint {
    name:      string;
    latitude:  number;
    longitude: number;
}

export interface ExternalIDS {
    dataplor: string;
}

export interface Metadata {
    phone?:      string;
    open_hours?: OpenHours;
    website?:    string;
}

export interface OpenHours {
    periods:       Period[];
    weekday_text?: string[];
}

export interface Period {
    open:   Close;
    close?: Close;
}

export interface Close {
    day:  number;
    time: string;
}
