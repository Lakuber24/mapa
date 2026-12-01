import { useContext } from "react"
import { MapContext, PlacesContext } from "../context"
import type { TravelMode } from "../interfaces/directions"

const MODOS: { valor: TravelMode, nombre: string }[] = [
    { valor: 'driving', nombre: 'Carro' },
    { valor: 'walking', nombre: 'A pie' },
    { valor: 'cycling', nombre: 'Bicicleta' },
]

// Convierte minutos a un texto como "1 h 25 min"
const formatearTiempo = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`
    const horas = Math.floor(minutes / 60)
    const resto = minutes % 60
    return resto === 0 ? `${horas} h` : `${horas} h ${resto} min`
}

export const RouteInfo = () => {

    const { routeInfo, destination, travelMode, isLoadingRoute, getRouteBetweenPoints, clearRoute } = useContext(MapContext)
    const { userLocation } = useContext(PlacesContext)

    // Si no hay ruta ni se está calculando, no se muestra nada
    if (!routeInfo && !isLoadingRoute) return null

    const cambiarModo = (modo: TravelMode) => {
        if (!userLocation || !destination || modo === travelMode) return
        getRouteBetweenPoints(userLocation, destination, modo)
    }

    return (
        <div className="route-info">
            <p className="route-destino">
                Ruta hacia <strong>{destination?.name ?? '...'}</strong>
            </p>

            <div className="route-modos">
                {MODOS.map(modo => (
                    <button key={modo.valor}
                        className={`route-modo ${travelMode === modo.valor ? 'activo' : ''}`}
                        onClick={() => cambiarModo(modo.valor)}
                        disabled={isLoadingRoute}
                    >
                        {modo.nombre}
                    </button>
                ))}
            </div>

            {isLoadingRoute ? (
                <p className="route-cargando">Calculando ruta...</p>
            ) : (
                <div className="route-datos">
                    <div>
                        <span className="route-valor">{routeInfo?.kms} km</span>
                        <span className="route-etiqueta">Distancia</span>
                    </div>
                    <div>
                        <span className="route-valor">{formatearTiempo(routeInfo?.minutes ?? 0)}</span>
                        <span className="route-etiqueta">Tiempo aprox.</span>
                    </div>
                </div>
            )}

            <button className="route-quitar" onClick={clearRoute}>
                Quitar ruta
            </button>
        </div>
    )
}
