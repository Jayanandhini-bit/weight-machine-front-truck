import api from "../api/axios";


const RFIDRoutes ={

postRFIDData : async (payload) =>{
try{
    const response = await api.post("/add/rfidData",payload)
    return response.data;
}
catch(error){
    console.log(error)
    throw error
}
},

getRFIDData : async () =>{
    try{
        const response = await api.get("/get/rfidData")
        return response.data;
    }
    catch(error){
        console.log(error)
        throw error
    }
},

getFilteredRFIDData : async (arg1, arg2) =>{
    try{
        const response = await api.get(`/get/filtered/rfidData?RFID=${arg1}&ROLL_NO=${arg2}`)
        return response.data;
    }
    catch(error){
        console.log(error)
        throw error
    }
},

deleteRFIDData : async (id) =>{
        try{
            const response = await api.delete(`delete/rfidData/${id}`)
            return response.data;
        }
        catch(error){
            console.log(error)
            throw error
        }
 },

}


export default RFIDRoutes;