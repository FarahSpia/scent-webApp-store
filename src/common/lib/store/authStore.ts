import {create} from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {userInfo} from "../../types/auth.type";


interface authState{
      user:userInfo
      isAuthenticate:boolean
      login:({userId,role}:userInfo)=>void
}

const emptyUser:userInfo = {
     userId:undefined,
     role:undefined,
}


export const useAuthStore = create<authState>()(
    persist(

       (set)=> ({
           user:emptyUser,
           isAuthenticate:false,
          
           login: ({userId,role}:userInfo)=> set({user:{userId,role},isAuthenticate:true}),

           logout:()=> set({user:emptyUser,isAuthenticate:false})
   
       }),
       {
        name: "auth-storage", //keyof localstorage
       storage: createJSONStorage(() => localStorage), 
       }

    )
)