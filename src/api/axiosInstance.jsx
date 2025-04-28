import axios from "axios"


export const authAxios = axios.create({

   baseURL : "http://localhost:5000" // Auth Base URL

})


export const weightDataAxios = axios.create({
    baseUrl : "http://localhost:5001" // Weight Data Base URL
})


weightDataAxios.interceptors.request.use((config)=>{

const token = localStorage.getItem("token")

if(token){
    config.headers["Authorization"] = `${token}`
}

return config;

})

export const truckApiAxios = axios.create({

    baseURL : "http://localhost:5002" // Truck Api Base URL
 
 })

export const driverApiAxios = axios.create({

    baseURL : "http://localhost:5003" // Driver Api Base URL
 
 })