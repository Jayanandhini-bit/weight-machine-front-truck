import api from "../api/axios";

const truckRoutes = {

    //Truck Api Get Route
    getTruckApi:async ()=>{
    try{
        const response = await api.get("/get/truck_data") 
        return response.data;
    }
    catch(error){
        console.log(error)
        throw error
    }
    },

    //Truck Api Post Route
    posrTruckApi: async(payload)=>{
        try{
            const response = await api.post("/add/truck_details", payload)
            return response.data;
        }
        catch(error){
            console.log(error)
            throw error
        }
    },

    //Truck Api Update Route
    updateTruckApi:async(payload,id)=>{
        try{
            const response = await api.put(`/update/truck_details/${id}`,payload)
            return response.data;
        }
        catch(error){
            console.log(error)
            throw error
        }
    },
    
    //Truck Api Delete Route
    deleteTruckApi:async(id)=>{
        try{
            const response = await api.delete(`/add/truck_details/${id}`)    
            return response.data;   
        }
        catch(error){
            console.log(error)
            throw error
        }
    }
}
    
export default truckRoutes;