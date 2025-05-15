import api from "../api/axios";

const weightMachineRoutes = {

//Weight Machine Api Serial Reader Start Route
startSerialReaderApi:async ()=>{
try{
    const response = await api.post("/start_serial_reader",{},)
    return response.data;
}
catch(error){
    console.log(error)
    throw error
}
},

//Weight Machine Api Serial Reader Get Data Route
getWeighttMachineDataApi: async(payload)=>{
    try{
        const response = await api.get("/weights/datas")
        return response.data;
    }
    catch(error){
        console.log(error)
        throw error
    }
}

}

export default weightMachineRoutes;