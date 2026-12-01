import { LngLatBounds, Marker, Popup, type Map } from "mapbox-gl";
import type { JSX } from "react/jsx-runtime";
import { MapContext } from "./MapContext";
import { useContext, useEffect, useReducer } from "react";
import { MapReducer } from "./MapReducer";
import { PlacesContext } from "../places/PlacesContext";
import { directionsApi } from "../../apis";
import type { Destination, DirectionsResponse, RouteInfo, TravelMode } from "../../interfaces/directions";

export interface MapState{
    isMapReady: boolean;
    map?:Map;
    markers?: Marker[];
    routeInfo?: RouteInfo;
    destination?: Destination;
    travelMode: TravelMode;
    isLoadingRoute: boolean;
}

const INITIAL_STATE: MapState = {
    isMapReady: false,
    map: undefined,
    markers: [],
    routeInfo: undefined,
    destination: undefined,
    travelMode: 'driving',
    isLoadingRoute: false
}

// Nombre de la capa y la fuente donde se dibuja la ruta en el mapa
const ROUTE_ID = 'RouteString'

interface Props {
  children: JSX.Element | JSX.Element[];
}

export const MapProvider = ({ children }: Props) => {

    const [state, dispatch] = useReducer(MapReducer, INITIAL_STATE)

    const {userLocation, places} = useContext(PlacesContext)

    // Crea un popup con texto seguro (setText/DOM en vez de HTML con datos externos)
    const crearPopup = (titulo: string, lineas: string[]) => {
      const contenedor = document.createElement('div')
      contenedor.className = 'popup-content'
      const h4 = document.createElement('h4')
      h4.textContent = titulo
      contenedor.appendChild(h4)
      for (const linea of lineas) {
        const p = document.createElement('p')
        p.textContent = linea
        contenedor.appendChild(p)
      }
      return new Popup().setDOMContent(contenedor)
    }

    useEffect(() => {
      // Si el mapa aún no está listo, no hay nada que dibujar
      if (!state.map) return

      state.markers?.forEach(marker => marker.remove())
      const newMarkers: Marker[] = []
      for (const place of places) {
        const {longitude, latitude} = place.properties.coordinates;
        const popup = crearPopup(place.properties.name, [
          place.properties.full_address,
          `${longitude}, ${latitude}`
        ])
        const newMarker = new Marker()
          .setLngLat([longitude,latitude])
          .setPopup(popup)
          .addTo(state.map)
        newMarkers.push(newMarker)
      }
      dispatch({ type: 'setMarkers', payload: newMarkers })
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [places, state.map])

    const setMap = (map: Map) => {
        if (userLocation) {
          const myLocation = crearPopup('Mi ubicación', [
            `Longitud, latitud: ${userLocation.join(', ')}`
          ])
          new Marker({ color: 'red' })
            .setLngLat(userLocation)
            .setPopup(myLocation)
            .addTo(map)
        }
        dispatch({ type: 'setMap', payload: map })
    }

    // Borra la línea de la ruta anterior (si existe)
    const removeRouteLayer = (map: Map) => {
      if (map.getLayer(ROUTE_ID)) map.removeLayer(ROUTE_ID)
      if (map.getSource(ROUTE_ID)) map.removeSource(ROUTE_ID)
    }

    // NUEVA FUNCIONALIDAD: pide la ruta a la API de Directions y la dibuja en el mapa
    const getRouteBetweenPoints = async (
      start: [number, number],
      destination: Destination,
      mode: TravelMode = state.travelMode
    ) => {
      if (!state.map) return

      dispatch({ type: 'setLoadingRoute' })

      try {
        // Ejemplo de URL: /driving/-76.53,3.45;-76.52,3.42
        const resp = await directionsApi.get<DirectionsResponse>(
          `/${mode}/${start.join(',')};${destination.coords.join(',')}`
        )

        const route = resp.data.routes[0]
        if (!route) {
          alert('No se encontró una ruta hasta ese lugar')
          dispatch({ type: 'clearRoute' })
          return
        }

        const { distance, duration, geometry } = route
        const coords = geometry.coordinates as [number, number][]

        // Distancia en km (2 decimales) y tiempo en minutos
        const kms = Math.round((distance / 1000) * 100) / 100
        const minutes = Math.round(duration / 60)

        // Ajusta el zoom para que se vea la ruta completa
        const bounds = new LngLatBounds(start, start)
        for (const coord of coords) {
          bounds.extend(coord)
        }
        // Deja espacio para el buscador (izquierda) y el panel de la ruta (abajo)
        const pantallaGrande = window.innerWidth > 768 && window.innerHeight > 600
        state.map.fitBounds(bounds, {
          padding: pantallaGrande
            ? { top: 80, bottom: 240, left: 280, right: 80 }
            : 40
        })

        // Dibuja la ruta como una línea (GeoJSON LineString)
        removeRouteLayer(state.map)
        state.map.addSource(ROUTE_ID, {
          type: 'geojson',
          data: {
            type: 'Feature',
            properties: {},
            geometry: {
              type: 'LineString',
              coordinates: coords
            }
          }
        })
        state.map.addLayer({
          id: ROUTE_ID,
          type: 'line',
          source: ROUTE_ID,
          layout: {
            'line-cap': 'round',
            'line-join': 'round'
          },
          paint: {
            'line-color': '#ff8e3c',
            'line-width': 6
          }
        })

        dispatch({
          type: 'setRoute',
          payload: { routeInfo: { kms, minutes }, destination, travelMode: mode }
        })
      } catch (error) {
        console.log(error)
        alert('No se pudo calcular la ruta. Intenta de nuevo.')
        dispatch({ type: 'clearRoute' })
      }
    }

    // Quita la ruta del mapa y cierra el panel
    const clearRoute = () => {
      if (state.map) removeRouteLayer(state.map)
      dispatch({ type: 'clearRoute' })
    }

  return (
    <MapContext.Provider value={{
        ...state,
        setMap,
        getRouteBetweenPoints,
        clearRoute
    }}
    >
      {children}
    </MapContext.Provider>
  )
}
