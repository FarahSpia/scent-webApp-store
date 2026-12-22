import Verification from "@/src/features/auth/components/loginVerification";
import PIZA from "@/src/assets/icons/PIZA.png"
import Image from "next/image"
import { Suspense } from "react";

export default async  function  Login() {

    return (
         <div className="flex flex-col items-center gap-6 w-[430px] max-md:w-[90%] bg-surface border border-border-subtle rounded-[24px] p-8 max-md:p-6 shadow-card">

            <header className="w-full flex flex-col items-center text-center gap-2">
             <h1 className=" py-3"><Image alt="نَفَس" src={PIZA} /></h1>
             <h2 className="font-bold text-[30px] text-ink">کد تایید</h2>

             <p className=" text-[14px] font-medium text-ink-secondary">
                 کد ۶ رقمی ارسال‌شده به شماره موبایل خود را وارد کنید
              </p>

           </header>
           <Suspense fallback={<div className="text-ink-muted">بارگذاری....</div>}>
            <Verification/>
            </Suspense>

           </div>
    )
}
