import type {Response } from "@/src/common/types/api.type";
import type { role } from "@/src/common/types/auth.type";

interface loginRequest {
     otpCode:string
}

interface loginCompeletation {
     user:{
          userId:string,
         role:role | undefined ,
     }, 
     accessToken:string
}


export type loginRequest_action = Response<loginRequest>;

export type loginVerification_action = Response<loginCompeletation>;

export type logout_action = Response<undefined>;