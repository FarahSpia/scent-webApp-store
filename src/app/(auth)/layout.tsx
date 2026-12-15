"use client"


export default function authLayout({children}:Readonly<{children:React.ReactNode}>){

    return(

        <main dir="rtl" className="min-h-screen w-full flex items-center justify-center bg-light-background text-light-foreground">
            {children}
        </main>
    )

}
