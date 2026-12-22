"use client"

import ThemeToggle from "@/src/common/ui/buttons/themeToggle";

export default function authLayout({children}:Readonly<{children:React.ReactNode}>){

    return(

        <main dir="rtl" className="relative min-h-screen w-full flex items-center justify-center bg-page text-ink">
            <div className="fixed top-4 left-4 z-40">
                <ThemeToggle />
            </div>
            {children}
        </main>
    )

}
