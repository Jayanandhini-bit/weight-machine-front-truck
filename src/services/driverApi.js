import api from "../api/axios";

const driverRoutes = {

//Driver Api Get Route
getDriverApi:async ()=>{
try{ 
    const response = await api.get("/get/driver/details")
    return response.data;
}
catch(error){
    console.log(error)
    throw error
}
},

//Driver Api Post Route
postDriverApi: async(payload)=>{
    try{
        const response = await api.post("/add/driver/details",payload)
        return response.data;
    }
    catch(error){
        console.log(error)
        throw error
    }
},

//Driver Api Update Route
updateDriverApi:async(payload, id)=>{
    try{
        const response=await api.put(`/update/driver/details/${id}`,payload)
        return response.data;               

    }
    catch(error){
        console.log(error)
        throw error
    }
},


//Driver Api Delete Route
deleteDriverApi:async(id)=>{
    try{
        const response=await api.delete(`/delete/driver/details/${id}`)
        return response.data;          
    }
    catch(error){
        console.log(error)
        throw error
    }
}
}


export default driverRoutes;