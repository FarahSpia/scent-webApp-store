"use client"
import { logout } from "../service/auth.service";
import SubmitButton from "@/src/common/ui/buttons/SubmitBt";
import { useActionState,useEffect } from "react";
import { logout_action } from "../types/action_type";
import { useRouter } from "next/navigation";

export default function Logout(){
   
      const router = useRouter();

    const action:logout_action = {success:false,message:""}
    const [state,formAction,pending] = useActionState(logout,action);
    
    // console.log("pending :",pending,"state :",state);

       useEffect(() => {
        
       if (state.success) {
        //  clearUser();
         router.replace("/home"); 
         router.refresh();
       }
     }, [state.success,router]);
     
    
    return(
        <form action={formAction}   className="flex flex-col gap-5 w-full ">
            <SubmitButton subLabel="خروج از حساب"   />
    </form>
    )

}