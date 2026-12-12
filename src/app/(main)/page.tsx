
import ListCards from "@/src/features/main/components/listCards";
import { Suspense } from "react";


export default function Home() {

  return (
    <div className="flex flex-col border flex-1 items-center justify-center bg-zinc-50 font-sans">
      <main className="flex border flex-1 w-full max-w-[1500px] flex-col items-center justify-between  sm:items-start">
      
        <Suspense fallback={<div>loading</div>}>
           <ListCards/>
         </Suspense>
       
      </main>
     </div>
  );
}
