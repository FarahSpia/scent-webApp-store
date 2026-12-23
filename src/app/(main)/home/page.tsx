
import dynamic from 'next/dynamic';
const  ListCards = dynamic(()=>import("@/src/features/main/components/listCards"),
  { loading: () => <div>loading...</div> })
import { getAccessToken } from '@/src/common/lib/services/authToken';
import { getProductList, getUserProductList } from "@/src/features/main/service/product.service";
import { Suspense } from "react";
import Logout from '@/src/features/auth/components/logout';
import HeroSection from '@/src/features/main/components/Landing/HeroSection/HeroSection';
import CategorySection from '@/src/features/main/components/Landing/catgory/CategorySection';


async function ProductList(){
       const token = await getAccessToken();
      if(token){
        const lists = await getUserProductList();
        const products = lists?.data || [];
        // console.log("user productList") 
      return <ListCards products={products}/>
      }
      const lists = await getProductList();
      const products = lists?.data || [];
      // console.log("public productList")
      return <ListCards products={products}/>
}

export default function Home() {
 
  return (
    <>
    <HeroSection/>
    <CategorySection/>
         {/* <div>
          <Logout/>
        </div>
        
          <div className="w-full px-10 pt-5 flex flex-col items-center border border-border-subtle">
            <Suspense fallback={<div className="border border-border-subtle text-ink-muted">loading</div>}>
           <ProductList/>
           </Suspense>

           <div className='w-full h-[200px] bg-surface-warm border border-border-subtle'>

            </div>

            <Suspense fallback={<div className="border border-border-subtle text-ink-muted">loading</div>}>
           <ProductList/>
           </Suspense>

            <div className='w-full h-[200px] bg-surface-warm border border-border-subtle'>

            </div>

            <Suspense fallback={<div className="border border-border-subtle text-ink-muted">loading</div>}>
           <ProductList/>
           </Suspense>


           </div>
          */}
     </>
  );
}


