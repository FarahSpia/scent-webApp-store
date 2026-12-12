"use server"

import { api } from "@/src/common/lib/services/apiClient";
import { handleAsyncAction} from "@/src/common/lib/services/responseHandler";
import type {
    loginRequest_action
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


