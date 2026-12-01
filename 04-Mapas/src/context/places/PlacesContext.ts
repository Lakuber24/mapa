import { createContext } from "react";
import type { Feature } from "../../interfaces/places";

export interface PlacesContext {
    isLoading: boolean;
    userLocation?: [number, number];
    isLoadingPlaces?: boolean;
    places: Feature[];

    //metodos
    buscarLugares: (consulta: string) => Promise<Feature[]>
}

export const PlacesContext = createContext<PlacesContext>(
    {} as PlacesContext);