
export const Loading = () => {
  return (
    <div className="loading-map d-flex justify-content-center align-items-center">
        <div className="text-center">
            <span className="badge theme-primary">
            <span className="spinner-border" aria-hidden="true"
                    style={{width: '1.5rem', height: '1.5rem'}}></span>
            <span role="status">Loading</span>
            </span>
            <p>Obteniendo Ubicacion.....</p>
        </div>
    </div>
  )
}
