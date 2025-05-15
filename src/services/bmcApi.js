import api from "../api/axios"

const bmcRoutes = {
  getBMCApi: async () => {
    try {
      const response = await api.get("/get/bmcData")
      return response.data
    } catch (error) {
      console.log(error)
      throw error
    }
  },

  postBMCApi: async (payload) => {
    try {
      const response = await api.post("/post/bmcData", payload)
      return response.data
    } catch (error) {
      console.log(error)
      throw error
    }
  },

  updateBMCApi: async (payload, id) => {
    try {
      const response = await api.put(`/update/bmcData/${id}`, payload)
      return response.data
    } catch (error) {
      console.log(error)
      throw error
    }
  },

  deleteBMCApi: async (id) => {
    try {
      const response = await api.delete(`/delete/bmcData/${id}`)
      return response.data
    } catch (error) {
      console.log(error)
      throw error
    }
  },
}

export default bmcRoutes
