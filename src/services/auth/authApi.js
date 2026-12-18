import axios from "axios"

const registerController=async({username,email,password})=>{
    try {
    const response=await axios.post("http://localhost:3000/api/register",{
        username,
        email,
        password
    },
    {withCredentials:true}
)
    return response.data
    } catch (error) {
       console.log(error);
       return error
       
    }

}

const loginController=async({email,password})=>{
    try {
    const response=await axios.post("http://localhost:3000/api/login",{
        email,
        password
    },
{withCredentials:true})
return response.data
        
    } catch (error) {
        throw new Error("user can't Login")
    }
    
}

const logoutController=async()=>{
        try {
    const response=await axios.get("http://localhost:3000/api/logout",
{withCredentials:true})
return response.data
        
    } catch (error) {
        throw new Error("user can't Logout")
    }
    
}

const getMeController=async()=>{
        try {
    const response=await axios.get("http://localhost:3000/api/userGetMe",
{withCredentials:true})
return response.data
        
    } catch (error) {
       throw new Error("user can't get data")
    }
    
}

export{registerController,loginController,logoutController,getMeController}
