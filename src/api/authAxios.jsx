import axios from "axios";


const authAxios = axios.create({
    // baseURL: "http://13.211.213.169:5000",
    // baseURL:"http://127.0.0.1:5000"
     baseURL:"https://bvc-weight-machine-be.onrender.com"
})



authAxios.interceptors.request.use(config =>{

        config.headers["Content-Type"] = "application/json"
        return config
  
})


export default authAxios;