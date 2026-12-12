"use server"

import { api } from "@/src/common/lib/services/apiClient";
import { handleAsyncAction} from "@/src/common/lib/services/responseHandler";
import type {
    product_list
} from "../types/product.type";
import next from "next";


export async function getProductList():Promise<product_list>{
    
    const response = await handleAsyncAction(api.get<product_list>("/product"));
    console.log("products :",response)
    return response

}




