import api from "../api/axios"



const coordinatesApi = {

getDriverCoordinates: async () => {

    try{
       const response = await api.get("/get/driverCoordinates");
       return response.data;          
    }
    catch(error){
        console.log(error)
        throw error
    }

},

getDriverFilteredCoordinates: async (id) => {

    try{
       const response = await api.get("/get/driverCoordinates",{
        params:{DRIVER_ID:id}
       })
       return response.data;          
    }
    catch(error){
        console.log(error)
        throw error
    }

},

updateDriverCoordinates:async (id,payload) => {
try{
       const response = await api.put(`/update/driver/coordinates/${id}`,payload);
       return response.data;
    }
    catch(error){
        console.log(error)
        throw error
    }
}

}

export default coordinatesApi;