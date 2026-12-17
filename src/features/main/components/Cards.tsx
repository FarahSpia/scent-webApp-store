"use client"
import type { productList } from "../types/product.type"
import Image from "next/image"
import PlaceHolder from "@/src/assets/images/image_placeHolder.webp";
interface dataList {
    data:productList
}

// import Ima from "@/src/common/assets/images/Fragrance2.webp";

// import { useAuthStore } from "@/src/common/lib/store/authStore"

export default function Lists(data:dataList){
    
    // const user = useAuthStore((u)=>u.user);
    // console.log("user:",user);

    // const imageUrl ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTupMU6G5NGfqm_zSZYo8XFoErWKSAqdM1L1OvmsWDERA&s=10"
    //  const imageUrl = "https://scent-store-backend.onrender.com/uploads/product/cfa10d6c-a1d7-447f-99fe-c1bd3058f8ac.png"
    const image = data.data.images.find((el) => el.isMain === true);
    const imageUrl = image?.url ?? PlaceHolder;
    const alt = image?.alt ?? data.data?.title ??"default alt";
    return(
        <>
        <div className="w-[150px] rounded-[10px] p-2  bg-[brown]">

            <Image unoptimized loading="eager"  alt={alt} src={imageUrl} width={150} height={200}/>
            <p className="border text-[15px]  rounded-[10px] text-center">{data.data.title}</p>
        </div>

        </>
    )
}