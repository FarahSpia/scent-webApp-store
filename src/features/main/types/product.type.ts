import type { Response } from "@/src/common/types/api.type"

 interface variants {
     id:string,
     title:string,
     price:string,
     discount:number,
     stock:number,
     isDefault:boolean
}

interface variantDetail {
     id:string,
     productId:string,
     title:string,
     sku:string,
     volume:string,
     price:number,
     discount:number,
     stock:number,
     isDefault:boolean,
     isActive:boolean,
     createdAt:string,
     updatedAt:string
}

interface category {
      id:string,
      title:string,
      slug:string,
      imageUrl:string | null
}
interface categoryList {
     productId:string,
     categoryId:string,
     category:category
}

export interface commentItem {
     id:string,
     rate:number,
     content:string,
     like:number,
     dislike:number,
     createdAt:string,
     updatedAt:string
}

export interface productNotes {
     top?: string[],
     middle?: string[],
     base?: string[]
}

export interface productDetail { 
     id:string,
     title:string,
     slug:string,
     shortDescription:string,
     description:string,
     details:{
          brand:string,
          gender:"male" | "female" | "unisex",
          origin: string,
          scentFamily?: string,
          intensity?: string,
          longevity?: string,
          recommendedSpaces?: string[],
          notes?: productNotes | string[]
     },
     howToUse:string,
     Warning:string,
     rateAvg:number,
     rateCount:number,
     isActive:boolean,
     createdAt:string,
     updatedAt:string,
     comments:commentItem[],
     variants:variantDetail[],
     images:image[],
     categories:categoryList[]

}

export interface image{
     id:string,
     url:string,
     alt:string,
     productId:string,
     sortOrder:number,
     isMain:boolean,
     createdAt:string
}



export interface productList {
      id:string,
      title:string,
      slug:string,
      shortDescription:string,
      images:image[],
      favorites:unknown,
      rateAvg:number,
      rateCount:number,
      isFavorites:boolean,
      variants:variants[],
      inStock:boolean,
      minPrice:number,
      maxPrice:number
}

export interface ProductMeta {
     page: number,
     limit: number,
     total: number,
     totalPage: number
}

export type ProductSort = "newest" | "price_asc" | "price_desc" | "rate" | "popular";

export interface ProductListQuery {
     page?: number,
     limit?: number,
     search?: string,
     categoryId?: number,
     collectionId?: number,
     minPrice?: number,
     maxPrice?: number,
     inStock?: boolean,
     isActive?: boolean,
     minRate?: number,
     sort?: ProductSort
}

export interface CategoryItem_productList {
     id: string | number,
     title: string,
     slug: string,
     description?: string | null,
     imageUrl?: string | null,
     parentId?: string | number | null,
     isActive?: boolean,
     _count?: {
          products: number;
          children: number;
     };
}

export interface CategoryItem_landing {
     id: string | number;
     title: string;
     slug: string;
     description?: string | null;
     imageUrl?: string | null;
     parentId?: string | number | null;
     _count?: {
          products: number;
          children: number;
     };
}

export type product_list = Response<productList[]>;
export type product_detail = Response<productDetail>;

export type category_productList = Response<CategoryItem_productList>;
export type category_list_landing = Response<CategoryItem_landing[]>;

export type CategoryItem = CategoryItem_productList;
export type categoryItem = CategoryItem_landing;
