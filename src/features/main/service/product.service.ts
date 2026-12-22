import { api } from "@/src/common/lib/services/apiClient";
import { serverApi } from "@/src/common/lib/services/apiServer";
import { handleAsyncAction} from "@/src/common/lib/services/responseHandler";
import {cacheTag,cacheLife} from 'next/cache'
import type {
    product_list,
    product_detail
} from "../types/product.type";



export async function getProductList():Promise<product_list>{
    "use cache"
    cacheTag("product")
    cacheLife("seconds")
    const response = await handleAsyncAction(api.get<product_list>("/product",{params:{limit:5,page:1}}));
    // console.log("products :",response)
    return response
}

export async function getUserProductList():Promise<product_list>{
    const response = await handleAsyncAction(serverApi.get<product_list>("/product",{params:{limit:5,page:1},auth:true}));
    return response
}


export async function getProductDetail(slug:string):Promise<product_detail>{
    "use cache"
    cacheTag(`productDetail=${slug}`)
    cacheLife("minutes")
    const response = await handleAsyncAction(api.get<product_detail>(`/product/slug/${slug}`,));
    return response;
}





