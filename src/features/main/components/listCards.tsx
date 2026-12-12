
import { getProductList } from "../service/product.service";
import type { productList } from "../types/product.type";
import Cards from "./Cards"

export default async function Lists(){
   
    const lists = await getProductList();
      const products = lists?.data;

    return(
        <>
        <div className=" h-[40px] border">
           {products ? products.map((e:productList)=>(
             <Cards key={e.id} data={e}/>
  
             )) : []}
        </div>

        </>
    )
}