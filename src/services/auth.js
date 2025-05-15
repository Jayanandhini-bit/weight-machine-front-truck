import authAxios from "../api/authAxios";

const AuthRoutes = {

// Login Route
loginApi : async (payload)=>{
try{
    const response = await authAxios.post("/auth/login", payload);

    return response.data;
}
catch(error){
    console.log(error)
    throw error
}
},

// Register Route
registerApi : async(payload)=>{
try{
    const response = await authAxios.post("/auth/register", payload);
    return response.data;

}
catch(error){
        console.log(error)
        throw error
}
}

}

export default AuthRoutes;