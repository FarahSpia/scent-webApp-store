'use client'

import SubmitButton from "@/src/common/ui/buttons/SubmitBt";
import Input from "@/src/common/ui/inputs/input"
import ApiToast from "@/src/common/components/apiToast";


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

    const [state,formAction] = useActionState(login_Request,action);

      if(state.success){
        redirect(`/login/verification?phoneNumber=${phoneNumber}&otpCode=${state.data?.otpCode}`)
        
      }

    return(
       <>
        <ApiToast state={state} showOnSuccess={false} />
        <form action={formAction}   className="flex flex-col gap-5 w-full ">

       <Input setEmail={setphoneNumber} email={phoneNumber}  type="text" name="phoneNumber" placeHolder="۰۹۱۲۳۴۵۶۷۸۹"
         label="شماره موبایل" />

       
          <SubmitButton subLabel="ارسال کد تایید" btColor="green"  />

     
        </form>
           
        </>
    )
}