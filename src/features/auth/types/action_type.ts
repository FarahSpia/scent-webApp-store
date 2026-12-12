import {Response } from "@/src/lib/hook/responseHandler";


interface loginRequest {
     otpCode:string
}

export type loginRequest_action = Response<loginRequest>;
