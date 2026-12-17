import { NextResponse, type NextRequest } from "next/server"
import {setAccessToken,setRefreshToken } from "./common/lib/services/authToken"
// import { handleAsyncAction } from "./common/lib/services/responseHandler"
// import { api } from "./common/lib/services/apiClient"

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
 const refreshToken = req.cookies.get("refreshToken")?.value;
 const accessToken = req.cookies.get("accessToken")?.value;

  // console.log("🔍 proxy:", pathname, "refreshToken:", !!refreshToken)

  if (pathname.startsWith("/home") && !accessToken && refreshToken) {

      // console.log("refreshToken :",refreshToken)

      // interface resType extends Response {
      //       success:boolean,
      //       data:{
      //         accessToken:string
      //       }
      // }

       const res = await fetch(`${process.env.API_URL}/auth/refresh`, {
      method: "POST",
      headers: {
        Cookie: `refreshToken=${refreshToken}`,
      },
    });


        if(res.ok){
         const data = await res.json();
         const response = NextResponse.next();
         const accessToken = data.data?.accessToken;

        //  const setCookies = res.headers.getSetCookie();
        //  console.log("setCookies from refresh:", setCookies);

        //  console.log("res :",res , "data :" , data);
   
         for (const cookie of res.headers.getSetCookie()) {
           const [pair] = cookie.split(";");
           const [name, ...rest] = pair.split("=");
           const value = rest.join("=");

          await setRefreshToken(name.trim(),value);
         }
   
         if(data.success && accessToken){
              //  console.log("set!!!!!!")
                await setAccessToken(accessToken)  
              }
          return response
        }      
   
       

        return NextResponse.redirect(new URL("/login", req.url));   
      }
     

          
      
  

   return NextResponse.next()
}

export const config = {
  matcher: ["/home/:path*", "/dashboard/:path*"],
}
