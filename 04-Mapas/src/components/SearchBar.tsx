import { useContext, useRef } from "react"
import { PlacesContext } from "../context"
import { SearchResult } from "./SearchResult"

export const SearchBar = () => {

    const debounceRef = useRef<ReturnType<typeof setTimeout>>(null)

    const { buscarLugares } = useContext(PlacesContext)

    const queryChanage = (e: React.ChangeEvent<HTMLInputElement>) => {
        if(debounceRef.current){
            clearTimeout(debounceRef.current)
        }
        debounceRef.current = setTimeout(() => {
            buscarLugares(e.target.value)
        }, 900)
    }

  return (
    <div className="search-bar-container">
        <input type="text" 
                placeholder="Ingresa un lugar..."
                className="form-input"
                onChange={queryChanage}
        />
        <SearchResult/>
    </div>
    
  )
}
