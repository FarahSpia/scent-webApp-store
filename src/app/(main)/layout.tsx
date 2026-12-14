

export default async function mainLayout({children,}: Readonly<{ children: React.ReactNode }>) {

    return (
         <>
         <div dir="rtl" className="flex flex-col border flex-1 items-center justify-center bg-zinc-50 font-sans">
               <main className="flex border flex-1 w-full max-w-[1500px] flex-col items-center justify-between  sm:items-start">
                 {children}
               </main>
              </div>
      </>
    )

}