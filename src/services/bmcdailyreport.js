import api from "../api/axios"

const bmcdailyRoutes = {
    getBmcDailyApi: async () =>{
        try{
            const response = await api.get("/get/bmc/data")
            return response.data
        } catch (error){
            console.log(error)
            throw error
        }
    },

    postBmcDailyApi: async (payload) => {
        try{
            const response = await api.post("/bmc/data",payload)
            return response.data
        } catch (error){
            console.log(error)
            throw(error)
        }
    },
    
    updateBmcDaily: async (payload, bmcCode) => {
        try{
            const response = await api.put(`/get/bmc/data/${bmcCode}`,payload)
            return response.data
         } catch (error) {
                console.log(error)
                throw(error)
            }
        },

    deleteBmcDaily: async (id) => {
        try{
            const response = await api.delete(`/get/bmc/data/delete/${id}`)
            return response.data
        } catch (error) {
            console.log(error)
            throw error
        }
    },
    
    // lorry page api printer
    postBmcDailylorryApi: async (payload) => {
        try{
            const response = await api.post("/bmc/data/printer",payload)
            return response.data
        } catch (error){
            console.log(error)
            throw(error)
        }
    },

    // lorry get trip api
    getBmcdailyTripApi: async () =>{
        try{
            const response = await api.get("/trip/get/details")
            return response.data
        } catch (error){
            console.log(error)
            throw error
        }
    },

    // trip_ report 
    getTripReportApi: async () =>{
        try{
            const response = await api.get("/trip/daily/report")
            return response.data
        } catch (error){
            console.log(error)
            throw error
        }
    },

    

}
export default bmcdailyRoutes