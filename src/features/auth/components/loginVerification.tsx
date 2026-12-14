'use client'

//components
import SubmitButton from "@/src/common/ui/buttons/SubmitBt";
import VerifyInput from "@/src/features/auth/ui/verifyInput"
import { useAuthStore } from "@/src/common/lib/store/authStore";
import {redirect,useSearchParams } from "next/navigation";
import {useState,useActionState} from "react";

//util/service

import type { loginVerification_action } from "../types/action_type";
import { handleAsyncAction } from "@/src/common/lib/services/responseHandler";
import { setAccessToken } from "@/src/common/lib/services/authToken";
import { api } from "@/src/common/lib/services/apiClient";

// import { login_verification } from "../service/auth.service";
// import toast_errorHandling from "@/util/hooks/errorHandling";

export default function Verification() {
      
     const searchParams = useSearchParams();
      const phoneNumber = searchParams.get("phoneNumber") ?? undefined;
    const[code,setCode] = useState<string>("");
    const login = useAuthStore((state)=> state.login);

    async function  login_verification(
      prevState:loginVerification_action,
      formData:FormData
    ):Promise<loginVerification_action> {
      
      const data = {
          phoneNumber: formData.get("phoneNumber") as string,
          otpCode: formData.get("otpCode") as string,
      }
    
      const response = await handleAsyncAction(api.post<loginVerification_action>("/api/auth/login/otpCode",data,{auth:false}));
      const accessToken = response.data?.accessToken;
      const user = response.data?.user;

      if(response.success && accessToken && user){

        login({userId:user.userId,role:user.role});

        await setAccessToken(accessToken);
        // document.cookie = `accessToken=${accessToken}; path=/; max-age=${15 * 60}; SameSite=Lax`;
      }
      return response
    
    }



      
    const action:loginVerification_action = {success:false,data:{user:{userId:"",role:undefined},accessToken:""}}

     const [state,formAction] = useActionState(login_verification,action);
      //  console.log("pending :",pending,"state :",state);
//    useEffect(()=>{
//             console.log("response",state)
//              if(state?.status) toast_errorHandling(Number(state.status));
//        },[state])

       if(state.success){
           redirect("/home")
       }
    

    //  if(state.success){
    //    redirect(`/register?step=registerFinal&userId=${state.data?.userId}`)
    //  }
    
    return(
       <>

        <form action={formAction} className="flex flex-col gap-5 w-full ">
            
            
            <input type="hidden" name="phoneNumber"  value={phoneNumber}/>
            <input type="hidden" name="otpCode"  value={code}/>

            <div className="flex justify-center w-full ">
              <VerifyInput length={6} onComplete={setCode} />
            </div>
                        
          <SubmitButton subLabel="ارسال کد تایید"  />


        </form>
           
        </>
    )
}