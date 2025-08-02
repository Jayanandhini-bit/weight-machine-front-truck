import axios from "axios";


const api = axios.create({
    //  baseURL: "http://13.211.213.169:5000",
    // baseURL:"http://127.0.0.1:5000"
    baseURL:"https://bvc-weight-machine-be.onrender.com"
})



api.interceptors.request.use(config =>{
    const token  = localStorage.getItem("token")
    if(token){
        config.headers["Authorization"] = token;
        config.headers["Content-Type"] = "application/json"
        return config
    }

    error =>Promise.reject(error)
})


export default api;