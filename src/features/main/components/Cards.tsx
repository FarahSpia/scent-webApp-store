"use client"
import type { productList } from "../types/product.type"

interface dataList {
    data:productList
}

export default function Lists(data:dataList){

    return(
        <>
        <div className=" h-[40px] border">
            {data.data.title}
        </div>

        </>
    )
}