import axios from "axios";
import { MAPBOX_TOKEN } from "../config";

const searchApi = axios.create({
    baseURL: "https://api.mapbox.com/search/searchbox/v1/forward",
    params: {
        limit: 5,
        language: 'es',
        access_token: MAPBOX_TOKEN,
    },
});

export default searchApi;