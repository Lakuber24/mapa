import { useContext, useLayoutEffect, useRef } from "react"
import { MapContext, PlacesContext } from "../context"
import { Loading } from "./Loading"
import { Map } from "mapbox-gl"

export const MapView = () => {

    const {isLoading, userLocation} = useContext(PlacesContext)

    const mapDiv = useRef<HTMLDivElement>(null)

    const {setMap} = useContext(MapContext)

    useLayoutEffect(() => {
        if (isLoading || !mapDiv.current || !userLocation) return

        const map = new Map({
            container: mapDiv.current,
            style: 'mapbox://styles/mapbox/standard',
            center: userLocation,
            zoom: 15
        })
        setMap(map)

        // Limpia el mapa al desmontar (evita mapas duplicados en StrictMode)
        return () => {
            map.remove()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isLoading])

    if(isLoading) {
    return <Loading />
    }    

  return (
    <div ref={mapDiv} style={{
        height: '100vh',
        width: '100vw'
    }}>
    </div>
  )
}
