import { BtnMyLocation, MapView, RouteInfo, SearchBar } from "../components"

export const HomeScreen = () => {
  return (
    <div>
      <MapView/>
      <BtnMyLocation/>
      <SearchBar/>
      <RouteInfo/>
    </div>
  )
}
