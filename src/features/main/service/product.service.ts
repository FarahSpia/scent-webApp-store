import { api } from "@/src/common/lib/services/apiClient";
import { serverApi } from "@/src/common/lib/services/apiServer";
import { handleAsyncAction} from "@/src/common/lib/services/responseHandler";
import {cacheTag,cacheLife} from 'next/cache'
import type {
    product_list,
    product_detail,
    category_list
} from "../types/product.type";

interface ProductListParams {
    limit?: number;
    page?: number;
    categoryId?: string | number;
}

export async function getProductList(params: ProductListParams = {}):Promise<product_list>{
    "use cache"
    cacheTag("product")
    cacheLife("seconds")
    const response = await handleAsyncAction(
        api.get<product_list>("/product",{
            params:{
                limit: params.limit ?? 12,
                page: params.page ?? 1,
                categoryId: params.categoryId,
            }
        })
    );
    return response
}

export async function getUserProductList(params: ProductListParams = {}):Promise<product_list>{
    const response = await handleAsyncAction(
        serverApi.get<product_list>("/product",{
            params:{
                limit: params.limit ?? 12,
                page: params.page ?? 1,
                categoryId: params.categoryId,
            },
            auth:true
        })
    );
    return response
}

export async function getCategories():Promise<category_list>{
    "use cache"
    cacheTag("category")
    cacheLife("minutes")
    const response = await handleAsyncAction(
        api.get<category_list>("/category",{params:{limit:50,page:1}})
    );
    return response
}


export async function getProductDetail(slug:string):Promise<product_detail>{
    "use cache"
    cacheTag(`productDetail=${slug}`)
    cacheLife("minutes")
    const response = await handleAsyncAction(api.get<product_detail>(`/product/slug/${slug}`,));
    return response;
}





