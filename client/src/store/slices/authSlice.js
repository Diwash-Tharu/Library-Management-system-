import { createSlice } from "@reduxjs/toolkit";
//  here we are going to halp to comminicate the backend and froentend with axios 

import axios from "axios";


const authSlice = createSlice({
    name:"auth",
    initialState:{
        loading:false,
        error:null,
        message:null,
        user:null,
        isAuthenticated:false,

    },
    reducer:{
        registerRequest(state){
            state.loading=true,
            state.error=null,
            state.message=null;
        },
        registerSuccess(state, action){
            state.loading=false;
            state.message= action.payload.message;
        },
        registerFailed(state, action){
            state.loading=false,
            state.error= action.payload
        },
        otpRequest(state){
            state.loading=true,
            state.error=null,
            state.message=null;
        },
        otpSuccess(state, action){
            state.loading=false;
            state.message= action.payload.message;
            state.isAuthenticated=true;
            state.user=action.playload.user;

        },
        otpFailed(state, action){
            state.loading=false,
            state.error= action.payload
        },
         loginRequest(state){
            state.loading=true,
            state.error=null,
            state.message=null;
        },
        loginSuccess(state, action){
            state.loading=false;
            state.message= action.payload.message;
            state.isAuthenticated=true;
            state.user=action.playload.user;

        },
        loginFailed(state, action){
            state.loading=false,
            state.error= action.payload
        },
        logoutRequest(state){
            state.loading=true;
            state.message=null;
            state.error=null;
        },
        logoutSuccess(state, action){
            state.loading=false;
            state.message= action.payload
            state.isAuthenticated=false;
            state.user=null;
        },
        logoutFailed(state,action){
            state.loading=false;
            state.error=action.payload;
            state.message=null;
        },
        resetAuthSlice(state){
            state.error=null;
            state.loading=false;
            state.message=null;
            state.user=state.user;
            state.isAuthenticated=state.isAuthenticated

        },
        getUserRequest(state){
            state.loading=true;
            state.error=null;
            state.message=null;
        },
        getUserSuccess(state, action){
            state.loading= false;
            state.user= action.payload.user;
            state.isAuthenticated=true;
        },
        getUserFailed(state){
            state.loading= false;
            state.user=null;
            state.isAuthenticated=false;
        },

        forgotPasswordRequest(state){
            state.loading=true;
            state.error=null;
            state.message=null;
        },
        forgotPasswordSuccess(state, action){
            state.loading= false;
            state.message=action.payload;
        },
        forgotPasswordFailed(state){
            state.loading= false;
            state.error= action.payload;
        },

        resetPasswordRequest(state){
            state.loading=true;
            state.error=null;
            state.message=null;
        },
        resetPasswordSuccess(state, action){
            state.loading= false;
            state.message=action.payload.message;
            // state.user= action.playload.user;
            // state.isAuthenticated=true
        },
        resetPasswordFailed(state){
            state.loading= false;
            state.error= action.payload;
        },


    }
})

export const register = (data)=>async(dispatch)=>{
    dispatch(authSlice.actions.registerRequest());
    await axios.post("", data,{
        withCredentials:true,
        headers:{
            "content-type":"application/json",

        },
    }).then(res=>{
        dispatch(authSlice.actions.registerSuccess(res.data))
    })
    .catch((error)=>{
        dispatch(authSlice.actions.registerFailed(error.response.data.message))
    })

}

export const otpVerification = (email,otp)=>async(dispatch)=>{
    dispatch(authSlice.actions.otpVerification());
    await axios.post("", {email,otp},{
        withCredentials:true,
        headers:{
            "content-type":"application/json",

        },
    }).then(res=>{
        dispatch(authSlice.actions.otpSuccess(res.data))
    })
    .catch((error)=>{
        dispatch(authSlice.actions.otpFailed(error.response.data.message))
    })

}

export const login= (data)=>async(dispatch)=>{
    dispatch(authSlice.actions.login());
    await axios.post("http://localhost:4000/api/v1/auth/login", data,{
        withCredentials:true,
        headers:{
            "content-type":"application/json",

        },
    }).then(res=>{
        dispatch(authSlice.actions.loginSuccess(res.data))
    })
    .catch((error)=>{
        dispatch(authSlice.actions.loginFailed(error.response.data.message))
    })

}


export const resetAuthSlice =()=>(dispatch)=>{
    dispatch(authSlice.action.resetAuthSlice())
}

export const logout= ()=>async(dispatch)=>{
    dispatch(authSlice.actions.otpVerification());
    await axios.get("http://localhost:4000/api/v1/auth/logout",{
        withCredentials:true,
       
    }).then(res=>{
        dispatch(authSlice.actions.logoutSuccess(res.data))
        dispatch(authSlice.action.resetAuthSlice())
    })
    .catch((error)=>{
        dispatch(authSlice.actions.logotFailed(error.response.data.message))
    })

}

export const getUser= ()=>async(dispatch)=>{
    dispatch(authSlice.actions.getUserRequest());
    await axios.get("http://localhost:4000/api/v1/user/all",{
        withCredentials:true,
       
    }).then(res=>{
        dispatch(authSlice.actions.getUserSuccess(res.data))
      
    })
    .catch((error)=>{
        dispatch(authSlice.actions.getUserFailed(error.response.data.message))
    })

}

export const forgotPassword= (email)=>async(dispatch)=>{
    dispatch(authSlice.actions.forgotPasswordRequest());
    await axios.post("http://localhost:4000/api/v1/auth/forgot-password", {email},{
        withCredentials:true,
        headers:{
            "content-type":"application/json",

        },
    }).then(res=>{
        dispatch(authSlice.actions.forgotPasswordSuccess(res.data))
    })
    .catch((error)=>{
        dispatch(authSlice.actions.forgotPasswordFailed(error.response.data.message))
    })

}


export const resetPassword= (data, token)=>async(dispatch)=>{
    dispatch(authSlice.actions.resetPasswordRequest());
    await axios.putForm("http://localhost:4000/api/v1/auth/password/update", {email},{
        withCredentials:true,
        headers:{
            "content-type":"application/json",

        },
    }).then(res=>{
        dispatch(authSlice.actions.resetPasswordSuccess(res.data))
    })
    .catch((error)=>{
        dispatch(authSlice.actions.resetPasswordFailed(error.response.data.message))
    })

}

// export default authSlice.reducers
export default authSlice.reducer;