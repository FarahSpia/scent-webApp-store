"use server"

import { api } from "@/src/common/lib/services/apiClient";
import { serverApi } from "@/src/common/lib/services/apiServer";
import { handleAsyncAction} from "@/src/common/lib/services/responseHandler";
import { setAccessToken,removeAccessToken,removeRefreshToken } from "@/src/common/lib/services/authToken";
import type {
    loginRequest_action,
    loginVerification_action,
    logout_action
} from "../types/action_type";

export async function login_Request(
 prevState:loginRequest_action ,
 formData:FormData
):Promise<loginRequest_action>{

  const data = {
    phoneNumber: formData.get("phoneNumber") as string,
  };

  const response = await handleAsyncAction(api.post<loginRequest_action>("/auth/login",data));
 
  return response;

}


export async function  login_verification(
  prevState:loginVerification_action,
  formData:FormData
):Promise<loginVerification_action> {
  
  const data = {
      phoneNumber: formData.get("phoneNumber") as string,
      otpCode: formData.get("otpCode") as string,
  }

  const response = await handleAsyncAction(api.post<loginVerification_action>("/auth/login/otpCode",data));
  const accessToken = response.data?.accessToken;
  if(response.success && accessToken){
    await setAccessToken(accessToken);
  }
  return response

}


export async function logout():Promise<logout_action>{

     const response = await handleAsyncAction(serverApi.get<logout_action>("/auth/logout",{auth:true}));
     
     if(response.success){
        Promise.all([
          await removeAccessToken(),
          await removeRefreshToken()
        ])
     }

     return response

}




