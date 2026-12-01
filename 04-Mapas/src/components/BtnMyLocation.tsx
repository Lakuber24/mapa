import { useContext } from "react"
import { MapContext, PlacesContext } from "../context"

export const BtnMyLocation = () => {


    const {isMapReady,map} = useContext(MapContext)
    const {isLoading,userLocation} = useContext(PlacesContext)

    const centerMap = () => {
        if(!isMapReady || isLoading || !userLocation) return
        map?.flyTo({
            zoom: 15,
            center: userLocation
        })
    }

  return (
    <button className="btn btn-primary"
      style={{position: 'fixed', top: '20px',right: '20px', zIndex: 9999}}
      onClick={centerMap}
    >
        mi ubicacion
    </button>
  )
}
