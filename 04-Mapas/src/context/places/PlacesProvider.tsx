import type { JSX } from "react/jsx-runtime";
import { PlacesContext } from "./PlacesContext";
import { useEffect, useReducer } from "react";
import { PlacesReducer } from "./PlacesReducer";
import {getUserLocation} from "../../helpers";
import type { Feature, PlacesResponse } from "../../interfaces/places";
import { searchApi } from "../../apis";

export interface PlacesState{
  isLoading: boolean;
  userLocation?: [number, number];
  isLoadingPlaces?: boolean;
  places: Feature[];
}

const INITIAL_STATE: PlacesState = {
  isLoading: true,
  userLocation: undefined,
  isLoadingPlaces: false,
  places: []
};

interface Props {
  children: JSX.Element | JSX.Element[];
}

export const PlacesProvider = ({children}: Props) => {

  const [state, dispatch] = useReducer(PlacesReducer, INITIAL_STATE);

  useEffect(() => {
    getUserLocation()
    .then((lngLat) => dispatch({type: 'setUserLocation', payload: lngLat}))
  }, [])
  
  const buscarLugares = async (consulta: string): Promise<Feature[]> => {

    if(consulta.length === 0){
      dispatch({type: 'setPlaces', payload: []})
      return [];
    }

    dispatch({type: 'setLoadingPlaces'})

    try {
      const resp = await searchApi.get<PlacesResponse>('',{
        params: {
          q: consulta,
          proximity: state.userLocation?.join(',')
        }
      })

      dispatch({type: 'setPlaces', payload: resp.data.features})
      return resp.data.features;
    } catch (error) {
      console.log(error)
      alert('No se pudo buscar el lugar. Revisa tu conexión o el token de Mapbox.')
      dispatch({type: 'setPlaces', payload: []})
      return [];
    }
  }

  return (
    <PlacesContext.Provider value={{
        ...state,
        buscarLugares
    }}
    >
      
      {children}
    </PlacesContext.Provider>
  )
}
