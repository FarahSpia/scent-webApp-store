"use server"

import { ApiError } from "./apiClient";
import type { Response } from "../../types/api.type";


export async function handleAsyncAction<T>(
  actionPromise: Promise<Response<T>>
): Promise<Response<T>> {
  try {

    const response = await actionPromise;
    const status = response.status || 200;

    return {
      success: status >= 200 && status < 300,
      status: status,
      message:response.message,
      data:response.data,
      meta:response.meta,
      redirect:response.redirect
    };
    
  } catch (error:unknown) {
    if(error instanceof ApiError){
        const Error = {
            success: false,
            status: error.statusCode,
            message: error?.message,
            error:{
              code:error?.error?.code
            }
        }
       console.log("Api Error : ",Error) 
       return Error;
    }
    
    console.log("Unexpected Error : ", error)

    return {
        success:false,
        message:"اتصال به سرور برقرار نشد، اتصال اینترنت خود را بررسی کنید",
        status:503,
        error:{ code: "NETWORK_ERROR" }
    }


  }
}