import type { Response } from "@/src/common/types/api.type"

interface variants {
     id:string,
     title:string,
     price:string,
     discount:number,
     stock:number,
     isDefault:boolean
}

interface image{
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

interface meta{
     page:number,
     limit:number,
     total:number,
     totalPage:number
}

export type product_list = Response<productList[]>;