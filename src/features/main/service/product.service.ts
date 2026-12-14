"use server"

import { api } from "@/src/common/lib/services/apiClient";
import { serverApi } from "@/src/common/lib/services/apiServer";
import { handleAsyncAction} from "@/src/common/lib/services/responseHandler";
import {cacheTag,cacheLife} from 'next/cache'
import type {
    product_list
} from "../types/product.type";



export async function getProductList():Promise<product_list>{
    "use cache"
    cacheTag("product")
    cacheLife("seconds")
    const response = await handleAsyncAction(api.get<product_list>("/product"));
    // console.log("products :",response)
    return response
}

export async function getUserProductList():Promise<product_list>{
    const response = await handleAsyncAction(serverApi.get<product_list>("/product",{auth:true}));
    return response
}





