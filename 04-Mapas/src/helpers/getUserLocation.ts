// Ubicación por defecto (centro de Cali) por si el usuario niega el permiso
// o el navegador no puede obtener la posición. Así la app no se queda cargando.
export const DEFAULT_LOCATION: [number, number] = [-76.5320, 3.4516];

export const getUserLocation = (): Promise<[number, number]> => {

    return new Promise((resolve) => {
        if (!('geolocation' in navigator)) {
            alert('Tu navegador no soporta geolocalización. Se usará una ubicación por defecto.');
            resolve(DEFAULT_LOCATION);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            ({ coords }) => {
                resolve([coords.longitude, coords.latitude]);
            },
            (err) => {
                console.log(err);
                alert('No se pudo obtener tu ubicación. Se usará una ubicación por defecto.');
                resolve(DEFAULT_LOCATION);
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
        );
    });
}
