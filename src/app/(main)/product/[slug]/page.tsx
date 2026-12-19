import Gallery from "@/src/features/main/components/productDetail/gallery";  
import { getProductDetail } from "@/src/features/main/service/product.service";
import { Suspense } from "react";


 async function ProductContent({params}:{params:Promise<{slug:string}>}){

    const {slug} = await params;
    const decodedSlug = decodeURIComponent(slug);

    const theProduct = await getProductDetail(decodedSlug);
    const image = theProduct.data?.images ?? [];
    // console.log("image:",image,"product",theProduct);
    // console.log("slug",decodedSlug);

    return(
        <>
         <div className="w-[400px] max-md:w-full  border">
           <Gallery images={image}/>
         </div>
        </>
    )

}


export default async function ProductDetail_page({params}:{params:Promise<{slug:string}>}){
   
    
 
    return(
        <>
         <div className="w-full p-2 flex flex-col items-center border">
            <Suspense fallback={<div>loading...</div>}>
              <ProductContent params={params}/>
           </Suspense>
         </div>
        </>
    )
}


