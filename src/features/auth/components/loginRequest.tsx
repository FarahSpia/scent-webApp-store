'use client'

import SubmitButton from "@/src/common/ui/buttons/SubmitBt";
import Input from "@/src/common/ui/inputs/input"


// import Link from "next/link"
import { redirect} from "next/navigation";
import { useActionState,useState} from "react"


import { 
  login_Request,
} from "../service/auth.service";

import type { loginRequest_action } from "../types/action_type";

export default function LoginRequest () {

     const [phoneNumber,setphoneNumber] = useState<string>("");
    
    const action:loginRequest_action = {success:false,data:{otpCode:"undefined"}}   

    const [state,formAction,pending] = useActionState(login_Request,action);
      console.log("pending:",pending,"state:",state);

      if(state.success){
        redirect(`/login/verification?phoneNumber=${phoneNumber}&otpCode=${state.data?.otpCode}`)
        
      }

    return(
       <>
        <form action={formAction}   className="flex flex-col gap-5 w-full ">

       <Input setEmail={setphoneNumber} email={phoneNumber}  type="text" name="phoneNumber" placeHolder="ایمیل خود را وارد کنید:"
         label="شماره تلفن"  errors={state?.message} />

       
          <SubmitButton subLabel="ارسال کد تایید"   />

     
        </form>
           
        </>
    )
}