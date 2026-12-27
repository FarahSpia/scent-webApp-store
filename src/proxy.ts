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

       let res: globalThis.Response;
       try {
         res = await fetch(`${process.env.API_URL}/auth/refresh`, {
           method: "POST",
           headers: {
             Cookie: `refreshToken=${refreshToken}`,
           },
           signal: AbortSignal.timeout(8000),
         });
       } catch {
         // Offline or backend unreachable: let the request continue and
         // let the page show its offline state instead of crashing.
         return NextResponse.next();
       }


        if(res.ok){
         const data = await res.json();
         const response = NextResponse.next();
         const accessToken = data.data?.accessToken;

        //  const setCookies = res.headers.getSetCookie();
        //  console.log("setCookies from refresh:", setCookies);

        //  console.log("res :",res , "data :" , data);
   
         try {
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
         } catch {
           // Cookie write failed: continue with the current session.
         }
         return response
        }      
   
       

        // Only clear the session on a real auth rejection.
        if (res.status === 401 || res.status === 403) {
          return NextResponse.redirect(new URL("/login", req.url));
        }

        // Network/server errors: keep the session and continue.
        return NextResponse.next();
      }
     

          
      
  

   return NextResponse.next()
}

export const config = {
  matcher: ["/home/:path*", "/dashboard/:path*"],
}
