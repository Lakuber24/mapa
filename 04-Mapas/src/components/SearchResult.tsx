import { useContext, useState } from "react"
import { MapContext, PlacesContext } from "../context"
import type { Feature } from "../interfaces/places"

export const SearchResult = () => {

    const { places, userLocation } = useContext(PlacesContext)

    const { map, getRouteBetweenPoints } = useContext(MapContext)

    const [activeId, setActiveId] = useState('')

    const onPlaceClick = (place: Feature) => {
        setActiveId(place.properties.mapbox_id)
        map?.flyTo({
                zoom: 15,
                center: place.geometry.coordinates as [number, number]
            })
    }

    // NUEVO: calcula la ruta desde mi ubicación hasta el lugar
    const getRoute = (place: Feature) => {
        if (!userLocation) return
        setActiveId(place.properties.mapbox_id)
        const { longitude, latitude } = place.properties.coordinates
        getRouteBetweenPoints(userLocation, {
            name: place.properties.name,
            coords: [longitude, latitude]
        })
    }

    return (
        <ul className="list-group mt-3">
            {places.map(place => (
                <li className={`list-group-item list-group-item-action pointer ${activeId === place.properties.mapbox_id ? 'active' : ''}`}
                    key={place.properties.mapbox_id}
                    onClick={() => onPlaceClick(place)}
                >
                    <h6>{place.properties.name}</h6>
                    <p className="text-muted" 
                        style={{fontSize: '12px', marginBottom: '0px'}}
                    >
                        {place.properties.full_address}
                    </p>
                    <button className="btn btn-outline-primary btn-sm"
                        onClick={(e) => {
                            e.stopPropagation()
                            getRoute(place)
                        }}
                    >
                        Direcciones
                    </button>
                </li>
            ))
            }
        </ul>
    )
}
