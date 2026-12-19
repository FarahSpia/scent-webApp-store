"use client"
import Image from "next/image";
import type { image } from "../../types/product.type";
import PlaceHolder from "@/src/assets/images/image_placeHolder.webp";
import { useState } from "react";


export default function Gallery({images}:{images:image[]}) {
  
  const defaultImage = 4;

  const main = images.find(m => m.isMain = true);
  const isMain = main?.url ?? PlaceHolder;
 
  const thumbs = images.slice(1, defaultImage);
  const moreCount = images.length - defaultImage;
  const allthumbs = images.slice(defaultImage,images.length);

   const [show,setShow] = useState<boolean>(false);

  return (
    <div className="w-full flex flex-col gap-4">
    
      <div className="rounded-2xl overflow-hidden border">
        <Image
          loading="eager"
          src={isMain}
          alt={main?.alt ?? "main"}
          width={400}
          height={300}
          className="w-full h-[300px] object-cover"
           
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        {thumbs.map((src, idx) => (
          <div key={idx} className="rounded-xl overflow-hidden">
            <Image
            loading="lazy"
              src={src?.url ?? PlaceHolder}
              alt={src.alt}
              width={300}
              height={100}
              className="w-full h-[100px]  object-cover"
            />
            
          </div>
        ))}

        
         {show && allthumbs.map((src, idx) => (
          <div key={idx} className="rounded-xl overflow-hidden">
            <Image
             loading="lazy"
              src={src?.url}
              alt={src.alt}
              width={300}
              height={100}
              className="w-full h-[100px] object-cover"
            />
            
          </div>
        ))}
       
       { moreCount > 0 &&
        <div className={`flex items-center justify-center h-[115px]  border rounded-xl text-gray-600`}>
          <button className="w-full h-full text-center" onClick={()=>setShow(!show)}>{`${ !show ? `+${moreCount} عکس های دیگر` : "نمایش کمتر"}`}</button>
        </div>
         }

      </div>
    </div>
  );
}
