import type { productList } from "../types/product.type";
import Cards from "./Cards"

export default async function Lists({products}:{products:productList[]}){
   
    return(
        <>
        <div className="w-full flex flex-row items-center p-1 border">
           {products ? products.map((e:productList)=>(
             <Cards key={e.id} data={e}/>
  
             )) : []}
        </div>

        </>
    )
}

