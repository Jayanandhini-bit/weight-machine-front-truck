import axios from "axios";


const authAxios = axios.create({
    baseURL:"http://127.0.0.1:5000"
})



authAxios.interceptors.request.use(config =>{

        config.headers["Content-Type"] = "application/json"
        return config
  
})


export default authAxios;