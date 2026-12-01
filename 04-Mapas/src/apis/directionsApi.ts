import axios from "axios";
import { MAPBOX_TOKEN } from "../config";

// API de Directions de Mapbox: calcula la ruta entre dos puntos
// Documentación: https://docs.mapbox.com/api/navigation/directions/
const directionsApi = axios.create({
    baseURL: "https://api.mapbox.com/directions/v5/mapbox",
    params: {
        alternatives: false,
        geometries: 'geojson',
        overview: 'full',
        steps: false,
        language: 'es',
        access_token: MAPBOX_TOKEN,
    },
});

export default directionsApi;
