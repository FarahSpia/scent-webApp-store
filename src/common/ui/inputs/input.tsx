'use client'
import {useState} from "react"

//type
import type { InputProps } from "./input-type";
import { toEnglishDigits, toPersianDigits } from "@/src/common/lib/util/digits";


export default function PasswordInput ({name,InputValueDefault,type,id,placeHolder,icon,label,errors,email,setEmail}:InputProps) {

    const [show,setShow] = useState<boolean>(false);


    return (
        <div className=" relative w-full">
        <label htmlFor={id ?? name} className="font-medium block mb-3 text-light-foreground">{label}</label>
        {/* controlled mode: show persian digits, submit english digits */}
        {setEmail && <input type="hidden" name={name} value={email ?? ""} />}
        <input
           name={setEmail ? undefined : name}
           type={show == true ? "text" : type}
           id={id ?? name}
           defaultValue={InputValueDefault}
           value={setEmail ? toPersianDigits(email ?? "") : email}
           onChange={(e)=> setEmail ? setEmail(toEnglishDigits(e.target.value)) : null}
          //  style={{
          //   backgroundImage:`url('/ico/auth/${icon}-ico.png')`
          //  }}
           placeholder={placeHolder}
           aria-invalid={!!errors}
           aria-describedby={errors ? `${id ?? name}-error` : undefined}
           className= {`
            border mb-2 w-full py-3 px-4 outline-none rounded-[12px] text-start bg-light-surface
            text-light-foreground placeholder:text-light-muted-foreground transition-colors
            focus:border-light-primary
            ${errors ? "border-light-error" : "border-light-border"}
             bg-no-repeat bg-[position:98%_55%]`}
          />

         {errors && <p id={`${id ?? name}-error`} role="alert" className="text-[13px] text-light-error">{errors}</p>}


         {type === "password" &&
         <button
           style={{
             backgroundImage : `url('/ico/auth/${show ? "eyeOpen" : "eyeClose"}-ico.png')`
           }}
           type="button"
          className={` cursor-pointer absolute left-[10px] top-[50px]  rounded-[50%] p-3
           transition-[1s] bg-no-repeat bg-[position:50%_50%] bg-[length:150%_150%] `}
          onClick={()=>setShow(!show)}
          >

        </button>}
        </div>
    )
}
