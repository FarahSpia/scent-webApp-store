'use client'
import { useFormStatus } from "react-dom";

interface submitType {
    subLabel:string,
    btColor?: "red" | "green"

}

export default function SubmitBt ({subLabel,btColor}:submitType) {

    const { pending } = useFormStatus();

    const color = btColor === "red" ? "bg-light-error text-light-primary-foreground"
                : btColor === "green" ? "bg-light-success text-light-primary-foreground"
                : "bg-light-foreground text-light-background"

    return (
    <button type="submit" disabled={pending} className={` whitespace-nowrap py-3 w-full rounded-[12px] cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed ${color} font-medium text-center`}>
     {pending ? "لطفا صبر کنید..." : subLabel}
    </button>
    )
}
