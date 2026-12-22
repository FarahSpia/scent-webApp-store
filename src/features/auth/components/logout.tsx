"use client"
import { logout } from "../service/auth.service";
import SubmitButton from "@/src/common/ui/buttons/SubmitBt";
import ApiToast from "@/src/common/components/apiToast";
import { useActionState,useEffect } from "react";
import { logout_action } from "../types/action_type";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/src/common/lib/store/authStore";

export default function Logout(){
   
      const router = useRouter();
     const logoutUser = useAuthStore((state)=>state.logout);
    const action:logout_action = {success:false,message:""}
    const [state,formAction] = useActionState(logout,action);
    
    // console.log("pending :",pending,"state :",state);

       useEffect(() => {
        
       if (state.success) {
        logoutUser();
        //  clearUser();
         router.replace("/home"); 
         router.refresh();
       }
     }, [state.success,router, logoutUser]);
     
    
    return(
        <form action={formAction}   className="flex flex-col gap-5 w-full ">
            <ApiToast state={state} successMessage="با موفقیت خارج شدید" />
            <SubmitButton subLabel="خروج از حساب"   />
    </form>
    )

}