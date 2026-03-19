import axios from "axios"

export const apiClient = axios.create({
    baseURL: "https://api-v3.mbta.com",
    timeout: 10000
})