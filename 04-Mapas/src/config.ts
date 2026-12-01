// El token se lee de la variable de entorno VITE_MAPBOX_TOKEN.
// Si no existe, usa el token anterior para que el proyecto siga funcionando.
export const MAPBOX_TOKEN: string =
    import.meta.env.VITE_MAPBOX_TOKEN ?? 'pk.eyJ1Ijoic2N2OTAxMDI1IiwiYSI6ImNtdjhtMDAxazAwMTYyd29tZXV6YmthM2QifQ.JcgIXfjCroVzWHOeeQISEw'
