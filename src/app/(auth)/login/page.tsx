import LoginRequestFeild from "@/src/features/auth/components/loginRequest";
import PIZA from "@/src/common/assets/icons/PIZA.png"
import Image from "next/image"


export default  function  Login() {
   
   const currentStep = < LoginRequestFeild/>;

       
    return (
         <div className="flex flex-col items-center gap-5 w-[430px] max-md:w-[80%] ">


            <header className="my-2 w-full">
             <h1 className=" py-3"><Image alt="logo" src={PIZA} /></h1>
             <h1 className="font-bold/700 text-[36px] mb-5">تغییر رمز عبور</h1>
        
             <p className=" text-[14px] font-medium text-[#767676]">
                 برای تغییر رمز عبور خود ایمیل حساب خود را وارد کنید
              </p>
              
           </header>

           {currentStep}

           </div>
    )
}